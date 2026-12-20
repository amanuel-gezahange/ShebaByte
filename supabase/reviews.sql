-- ShebaByte client reviews. Run once: Supabase dashboard > SQL Editor > New query > paste > Run.

create table public.reviews (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  status     text not null default 'pending' check (status in ('pending', 'published', 'hidden')),
  rating     smallint not null check (rating between 1 and 5),
  quote      text not null check (char_length(quote) between 3 and 1500),
  name       text not null check (char_length(name) between 2 and 100),
  business   text check (char_length(business) between 2 and 120),
  role       text check (char_length(role) <= 80),
  service    text check (char_length(service) <= 100),
  contact    text check (char_length(contact) <= 200)  -- never shown on the website
);
create index reviews_published on public.reviews (created_at desc) where status = 'published';
create index reviews_published_by_rating on public.reviews (rating, created_at desc) where status = 'published';

-- Counts for the star bars, without reading every review.
create view public.review_stats with (security_invoker = true) as
  select rating, count(*)::int as total from public.reviews where status = 'published' group by rating;

-- Nobody can read or write these with a public key: row level security is on and there are no policies.
-- Only the website's server, using the secret key, has access.
alter table public.reviews enable row level security;
revoke all on public.reviews, public.review_stats from anon, authenticated;
grant select, insert, update, delete on public.reviews to service_role;
grant select on public.review_stats to service_role;
