-- ATHAR security fixes, 19 Dec 2026.
-- Applied to the live Supabase project (public schema) after the deep security audit.
-- Each block is idempotent; running this file again changes nothing.

-- Closes: anyone who knew a volunteer's email could overwrite that application's name, age and phone through the public submit function. A resubmission with a different phone for an email that already has a pending request is refused instead of adding a second row.
create or replace function public.submit_volunteer_request(p_name text, p_email text, p_age integer, p_phone text) returns void language plpgsql security definer set search_path to 'public' as $function$
declare v_name text; v_email text; v_phone text; v_raw text; v_digits text; v_intl boolean; v_n integer;
begin
  v_name := left(btrim(coalesce(p_name,'')),80);
  v_email := lower(btrim(coalesce(p_email,'')));
  v_raw := btrim(coalesce(p_phone,''));
  v_intl := (left(v_raw,1) = '+');
  v_digits := regexp_replace(v_raw, '\D', '', 'g');
  if length(v_name) < 2 then raise exception 'invalid name' using errcode='22023'; end if;
  if v_email = '' then raise exception 'email required' using errcode='22023'; end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'invalid email' using errcode='22023'; end if;
  if v_digits = '' then raise exception 'phone required' using errcode='22023'; end if;
  if p_age is null or p_age < 5 or p_age > 100 then raise exception 'invalid age' using errcode='22023'; end if;
  if (not v_intl) and left(v_digits,2) = '00' then v_digits := substr(v_digits,3); v_intl := true; end if;
  if length(v_digits) < 7 or length(v_digits) > 15 then raise exception 'invalid phone' using errcode='22023'; end if;
  if v_digits ~ '^([0-9])\1+$' then raise exception 'invalid phone' using errcode='22023'; end if;
  if v_intl then v_phone := '+' || v_digits; elsif v_digits ~ '^01[0-9]{9}$' then v_phone := v_digits; else v_phone := '+' || v_digits; end if;
  v_n := least(9, length(v_digits));
  update public.applications set name = v_name, age = p_age, phone = v_phone, created_at = now()
    where lower(email) = v_email and kind = 'volunteer' and status = 'new'
      and right(regexp_replace(coalesce(phone,''), '\D', '', 'g'), v_n) = right(v_digits, v_n);
  if found then return; end if;
  if exists (select 1 from public.applications where lower(email) = v_email and kind = 'volunteer' and status = 'new') then
    raise exception 'volunteer request already exists for this email' using errcode = 'P0001';
  end if;
  insert into public.applications(name, email, age, phone, kind, status) values (v_name, v_email, p_age, v_phone, 'volunteer', 'new');
end $function$;

-- Closes: volunteer rows (name, age, phone) were readable by anyone who signed up with the applicant's email, because sign-up has no email verification. The email match now applies to team applications only.
alter policy "applicant reads own" on public.applications to authenticated
  using (kind = 'team' and lower(email) = lower(auth.jwt() ->> 'email'));

-- Closes: the map page-view table accepted unlimited anonymous writes with any page name and id.
alter policy "pv_insert" on public.page_views to anon, authenticated
  with check (page = 'scholarship-map' and char_length(vid) >= 8 and char_length(vid) <= 64);

-- Adds the optional phone field the feedback form collects. Nullable, no default, no backfill; feedback RLS is unchanged and stays admin-only for reads.
alter table public.feedback add column if not exists phone text;

-- Makes PostgREST serve the new column without waiting for a restart.
notify pgrst, 'reload schema';
