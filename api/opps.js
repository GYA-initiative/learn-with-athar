/* ATHAR opportunities: the read-only "active opportunities of one kind" response.
   The pages used to read this straight from Supabase, so every visit paid the
   full origin round trip for the whole table before it could paint a single
   card. This serves the same rows, in the same order, with a 60-second cache:
   fresh hits come from memory, a stale hit answers immediately with the last
   good full result and refreshes in the background, and a failed refresh never
   replaces good data with an empty list. Nothing about the row shape, the
   counts, the filters or the paging changes. */
const SB = process.env.ATHAR_SUPABASE_URL || "https://jedjixrybyxhanaqokre.supabase.co";
const KEY = process.env.ATHAR_SUPABASE_ANON || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZGppeHJ5Ynl4aGFuYXFva3JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDI4NTYsImV4cCI6MjExMTI3ODg1Nn0.cDuijI1dkCsTh5ycPHUPCugEI1_4xQxCko-uhGBEVJs";
/* the exact columns and order the pages ask for today */
const SEL = "id,kind,title,org,url,country,level,funding,field,place,deadline,deadline_text,lang,active,sort,created_at,opens_at,mode,verified_at,updated_at,description,benefits,coverage,conditions,selection,steps,documents,official_notes,contact,duration,age,lang_req,awards,programs,commitment,branches,sources,status";
const ORD = {
  scholarship: "sort.asc,created_at.desc,id.asc",
  volunteer: "created_at.desc,id.asc",
  competition: "sort.asc,created_at.desc,id.asc"
};
const TTL = 60000;
const CH = 1000;
const MAX = 20000;
const CACHE = {}; /* kind -> {data, at, inflight} */

function slot(kind) {
  if (!CACHE[kind]) CACHE[kind] = { data: null, at: 0, inflight: null };
  return CACHE[kind];
}

async function fetchAll(kind) {
  const rows = [];
  for (let from = 0; from < MAX; from += CH) {
    const url = SB + "/rest/v1/opportunities?kind=eq." + kind + "&active=is.true&select=" + SEL +
      "&order=" + ORD[kind] + "&limit=" + CH + "&offset=" + from;
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 20000);
    let page;
    try {
      const r = await fetch(url, { headers: { apikey: KEY }, signal: ac.signal });
      if (!r.ok) throw new Error("supabase " + r.status);
      page = await r.json();
    } finally {
      clearTimeout(timer);
    }
    if (!Array.isArray(page)) throw new Error("supabase shape");
    for (const row of page) rows.push(row);
    if (page.length < CH) break;
  }
  return rows;
}

/* one refresh at a time per kind; a failure keeps the previous good rows */
function refresh(kind) {
  const s = slot(kind);
  if (s.inflight) return s.inflight;
  s.inflight = fetchAll(kind).then((rows) => {
    if (Array.isArray(rows) && rows.length) { s.data = rows; s.at = Date.now(); }
    return s.data;
  }).catch(() => s.data).then((data) => { s.inflight = null; return data; });
  return s.inflight;
}

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Cache-Control", "no-store");
    res.status(405).json({ message: "method not allowed" });
    return;
  }
  let q = {};
  try { q = new URL(req.url, "http://x").searchParams; } catch (e) { q = {}; }
  const kind = String(q.get ? (q.get("kind") || "") : "").trim();
  if (!ORD[kind]) {
    res.setHeader("Cache-Control", "no-store");
    res.status(400).json({ message: "bad kind" });
    return;
  }
  const limit = Math.min(Math.max(parseInt(q.get("limit") || "1000", 10) || 1000, 1), CH);
  const offset = Math.max(parseInt(q.get("offset") || "0", 10) || 0, 0);

  const s = slot(kind);
  const age = Date.now() - s.at;
  let data = s.data;
  let state;
  if (data && age < TTL) {
    state = "hit";
  } else if (data) {
    state = "stale";          /* last good full result now, refresh behind it */
    refresh(kind);
  } else {
    data = await refresh(kind);
    state = data ? "miss" : "error";
  }
  if (!data) {
    res.setHeader("Cache-Control", "no-store");
    res.status(503).json({ message: "opportunities unavailable" });
    return;
  }
  /* the edge keeps this for 60s too and revalidates in the background, so a
     visitor after a quiet minute still gets the cached body, not the origin */
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=60, stale-while-revalidate=600");
  res.setHeader("X-ATHAR-Cache", state);
  const body = JSON.stringify(data.slice(offset, offset + limit));
  if (req.method === "HEAD") { res.status(200).end(); return; }
  res.status(200).end(body);
};
