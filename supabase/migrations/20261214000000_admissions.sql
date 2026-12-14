begin;

create table public.admissions_enquiries (
  id uuid primary key,
  created_at timestamptz not null default now(),
  parent text not null check (char_length(parent) between 1 and 80),
  email text not null check (char_length(email) between 3 and 120),
  phone text not null check (char_length(phone) <= 25),
  grade text not null check (grade in ('Nursery','LKG','UKG','Class 1','Class 2','Class 3','Class 4',
    'Class 5','Class 6','Class 7','Class 8','Class 9','Class 10','Class 11','Class 12')),
  question text not null check (char_length(question) between 1 and 600),
  status text not null default 'new' check (status in ('new','contacted','closed')),
  rate_key text not null,
  email_sent_at timestamptz,
  email_lease_until timestamptz
);

alter table public.admissions_enquiries enable row level security;
revoke all on public.admissions_enquiries from public, anon, authenticated;
grant select, insert, update on public.admissions_enquiries to service_role;
create index admissions_recent_idx on public.admissions_enquiries (created_at desc, id desc);
create index admissions_rate_idx on public.admissions_enquiries (rate_key, created_at);
create index admissions_email_idx on public.admissions_enquiries (created_at) where email_sent_at is null;

create function public.submit_admissions_enquiry(
  p_id uuid, p_parent text, p_email text, p_phone text, p_grade text, p_question text, p_rate_key text
) returns text
language plpgsql set search_path = ''
as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_rate_key, 0));
  if exists (
    select 1 from public.admissions_enquiries where id = p_id and rate_key = p_rate_key
      and (parent, email, phone, grade, question) = (p_parent, p_email, p_phone, p_grade, p_question)
  ) then
    return 'duplicate';
  end if;
  if (
    select count(*) from public.admissions_enquiries
    where rate_key = p_rate_key and created_at > now() - interval '1 hour'
  ) >= 5 then
    return 'limited';
  end if;
  insert into public.admissions_enquiries (id, parent, email, phone, grade, question, rate_key)
    values (p_id, p_parent, p_email, p_phone, p_grade, p_question, p_rate_key)
    on conflict (id) do nothing;
  if not found then return 'conflict'; end if;
  return 'saved';
end;
$$;

create function public.claim_admissions_emails(p_id uuid default null)
returns table (id uuid, parent text, email text, phone text, grade text, question text)
language sql set search_path = ''
as $$
  with queue as (
    select enquiry.id from public.admissions_enquiries enquiry
    where enquiry.email_sent_at is null
      and enquiry.created_at > now() - interval '23 hours'
      and (enquiry.email_lease_until is null or enquiry.email_lease_until <= now())
      and (p_id is null or enquiry.id = p_id)
    order by enquiry.created_at
    limit 5
    for update skip locked
  )
  update public.admissions_enquiries enquiry
  set email_lease_until = now() + interval '5 minutes'
  from queue where enquiry.id = queue.id
  returning enquiry.id, enquiry.parent, enquiry.email, enquiry.phone, enquiry.grade, enquiry.question;
$$;

revoke execute on function public.submit_admissions_enquiry(uuid,text,text,text,text,text,text) from public, anon, authenticated;
revoke execute on function public.claim_admissions_emails(uuid) from public, anon, authenticated;
grant execute on function public.submit_admissions_enquiry(uuid,text,text,text,text,text,text) to service_role;
grant execute on function public.claim_admissions_emails(uuid) to service_role;

commit;
