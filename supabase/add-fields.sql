-- Adds role, service and contact to a reviews table that does not have them yet. Run once.
alter table public.reviews
  add column role    text check (char_length(role) <= 80),
  add column service text check (char_length(service) <= 100),
  add column contact text check (char_length(contact) <= 200);  -- never shown on the website
