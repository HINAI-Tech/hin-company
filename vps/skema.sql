-- =====================================================================
-- HINAI Tech: CMS blog, katalog template, dan permintaan website
-- Dijalankan otomatis oleh pasang.sh. Aman dijalankan ulang.
-- Basis datanya tidak terbuka ke internet: hanya situs yang memegang kunci
-- (HIN_DATA_KEY) yang bisa masuk lewat gerbang.
-- =====================================================================

set client_min_messages = warning;

-- ---------- Pengguna, sesi, dan keamanan ----------
create table if not exists public.cms_admins (
  user_id    uuid primary key default gen_random_uuid(),
  email      text not null unique,
  password_hash text not null,
  name       text not null default '',
  role       text not null default 'author' check (role in ('admin','editor','author')),
  active     boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.cms_sessions (
  token_hash text primary key,
  user_id    uuid not null references public.cms_admins(user_id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index if not exists cms_sessions_user on public.cms_sessions(user_id);

create table if not exists public.cms_rate (
  key        text primary key,
  count      int not null default 0,
  reset_at   timestamptz not null
);

create table if not exists public.cms_audit (
  id         bigint generated always as identity primary key,
  actor      text not null,
  action     text not null,
  entity     text not null,
  entity_id  text,
  detail     text,
  created_at timestamptz not null default now()
);
create index if not exists cms_audit_time on public.cms_audit(created_at desc);

-- ---------- Blog ----------
create table if not exists public.cms_authors (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  slug       text not null unique,
  title      text not null default '',
  bio        text not null default '',
  avatar     text not null default '',
  url        text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.cms_categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null unique,
  slug        text not null unique,
  description text not null default '',
  sort        int not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists public.cms_tags (
  id         uuid primary key default gen_random_uuid(),
  name       text not null unique,
  slug       text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.cms_articles (
  id                 uuid primary key default gen_random_uuid(),
  slug               text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title              text not null default '',
  subtitle           text not null default '',
  excerpt            text not null default '',
  content            text not null default '',
  status             text not null default 'draft' check (status in ('draft','pending','scheduled','published','archived')),
  category_id        uuid references public.cms_categories(id) on delete set null,
  author_id          uuid references public.cms_authors(id) on delete set null,
  featured           boolean not null default false,
  image              text not null default '',
  image_alt          text not null default '',
  image_caption      text not null default '',
  focus_keyword      text not null default '',
  secondary_keywords text[] not null default '{}',
  seo                jsonb not null default '{}',
  service            jsonb,
  links              text[] not null default '{}',
  read_time          int not null default 1,
  views              bigint not null default 0,
  publish_at         timestamptz,
  published_at       timestamptz,
  modified_at        timestamptz,
  working            jsonb,
  working_at         timestamptz,
  created_by         text not null default '',
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
create index if not exists cms_articles_status on public.cms_articles(status, publish_at);

create table if not exists public.cms_article_tags (
  article_id uuid not null references public.cms_articles(id) on delete cascade,
  tag_id     uuid not null references public.cms_tags(id) on delete cascade,
  primary key (article_id, tag_id)
);

create table if not exists public.cms_revisions (
  id         bigint generated always as identity primary key,
  article_id uuid not null references public.cms_articles(id) on delete cascade,
  snapshot   jsonb not null,
  note       text not null default '',
  actor      text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists cms_revisions_article on public.cms_revisions(article_id, created_at desc);

create table if not exists public.cms_media (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  path       text not null unique,
  url        text not null,
  mime       text not null,
  size       int not null,
  width      int,
  height     int,
  alt        text not null default '',
  caption    text not null default '',
  actor      text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.cms_redirects (
  id         uuid primary key default gen_random_uuid(),
  source     text not null unique check (source like '/%'),
  target     text not null default '',
  code       int not null default 301 check (code in (301,302,410)),
  created_at timestamptz not null default now()
);

create table if not exists public.cms_settings (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);

-- ---------- Katalog template dan permintaan ----------
create table if not exists public.web_template_categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null unique,
  slug        text not null unique,
  sort        int not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists public.web_templates (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name           text not null,
  category       text not null default '',
  description    text not null default '',
  style          text not null default '',
  features       text[] not null default '{}',
  pages          text[] not null default '{}',
  thumbnail      text not null default '',
  shot_desktop   text not null default '',
  shot_mobile    text not null default '',
  preview_url    text not null default '',
  price          bigint check (price is null or price >= 0),
  price_label    text not null default 'Konsultasi Penawaran',
  active         boolean not null default true,
  sort           int not null default 0,
  views          bigint not null default 0,
  picks          bigint not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table if not exists public.web_requests (
  id             uuid primary key default gen_random_uuid(),
  code           text not null unique,
  kind           text not null check (kind in ('custom','template')),
  template_slug  text not null default '',
  name           text not null,
  business       text not null default '',
  whatsapp       text not null,
  email          text not null default '',
  data           jsonb not null default '{}',
  files          jsonb not null default '[]',
  consult_status text not null default 'baru',
  quote_status   text not null default 'belum',
  work_status    text not null default 'belum',
  notes          text not null default '',
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index if not exists web_requests_time on public.web_requests(created_at desc);

-- ---------- Fungsi ----------
create or replace function public.cms_allow(p_key text, p_max int, p_seconds int)
returns boolean language plpgsql set search_path = public as $$
declare n int;
begin
  insert into cms_rate(key, count, reset_at) values (p_key, 1, now() + make_interval(secs => p_seconds))
  on conflict (key) do update set
    count = case when cms_rate.reset_at < now() then 1 else cms_rate.count + 1 end,
    reset_at = case when cms_rate.reset_at < now() then now() + make_interval(secs => p_seconds) else cms_rate.reset_at end
  returning count into n;
  if random() < 0.02 then delete from cms_rate where reset_at < now() - interval '1 day'; end if;
  return n <= p_max;
end $$;

create or replace function public.cms_bump(p_kind text, p_slug text)
returns void language plpgsql set search_path = public as $$
begin
  if p_kind = 'article' then update cms_articles set views = views + 1 where slug = p_slug and status in ('published','scheduled');
  elsif p_kind = 'template' then update web_templates set views = views + 1 where slug = p_slug and active;
  elsif p_kind = 'pick' then update web_templates set picks = picks + 1 where slug = p_slug and active;
  end if;
end $$;

-- Artikel terjadwal yang waktunya sudah lewat berubah status menjadi terbit.
create or replace function public.cms_publish_due()
returns int language plpgsql set search_path = public as $$
declare n int;
begin
  with due as (
    update cms_articles set status = 'published', published_at = coalesce(published_at, publish_at)
    where status = 'scheduled' and publish_at <= now() returning title, slug
  ), told as (
    insert into notifications (kind, title, body, link) select 'artikel', 'Artikel terjadwal sudah terbit', title, '/blog/' || slug from due
  )
  select count(*) into n from due;
  return n;
end $$;

-- ---------- Formulir kebutuhan proyek (/project-brief) ----------
create table if not exists public.project_briefs (
  id                   uuid primary key default gen_random_uuid(),
  service_type         text, pic_name text, position text, company_name text, email text, whatsapp text,
  company_address      text, operational_area text, current_website text, social_media text, project_name text,
  business_description text, project_goals jsonb not null default '[]', launch_target text, target_audience text,
  competitors          text, "references" text, reference_reason text, visual_style jsonb not null default '[]',
  primary_color        text, tagline text, assets jsonb not null default '[]', service_details jsonb not null default '{}',
  additional_notes     text, agreements jsonb not null default '[]',
  created_at           timestamptz not null default now()
);

-- ---------- Website klien ----------
create table if not exists public.sites (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name          text not null,
  template_slug text not null default '',
  request_id    uuid references public.web_requests(id) on delete set null,
  design        jsonb not null,
  rev           int not null default 1,
  status        text not null default 'draft' check (status in ('draft','online','nonaktif')),
  published_at  timestamptz,
  published_rev int,
  created_by    text not null default '',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create table if not exists public.site_versions (
  id         bigint generated always as identity primary key,
  site_id    uuid not null references public.sites(id) on delete cascade,
  design     jsonb not null,
  actor      text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists site_versions_site on public.site_versions(site_id, id desc);
create table if not exists public.site_members (
  site_id uuid not null references public.sites(id) on delete cascade,
  user_id uuid not null references public.cms_admins(user_id) on delete cascade,
  primary key (site_id, user_id)
);
-- Alamat sendiri. Diproses oleh domain.sh di VPS: memeriksa DNS, memasang HTTPS, lalu mengisi status.
create table if not exists public.site_domains (
  domain     text primary key check (domain ~ '^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$'),
  site_id    uuid not null references public.sites(id) on delete cascade,
  status     text not null default 'menunggu' check (status in ('menunggu','aktif','gagal')),
  message    text not null default '',
  tries      int not null default 0,
  checked_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.site_leads (
  id         uuid primary key default gen_random_uuid(),
  site_id    uuid not null references public.sites(id) on delete cascade,
  kind       text not null default 'formulir',
  data       jsonb not null default '{}',
  message    text not null default '',
  page       text not null default '',
  status     text not null default 'baru' check (status in ('baru','dibalas','selesai')),
  created_at timestamptz not null default now()
);
create index if not exists site_leads_site on public.site_leads(site_id, created_at desc);

alter table public.cms_admins drop constraint if exists cms_admins_role_check;
alter table public.cms_admins add constraint cms_admins_role_check check (role in ('admin','editor','author','klien'));

-- ---------- Notifikasi ----------
-- site_id kosong: untuk tim. Terisi: juga terlihat oleh pemilik situs itu.
create table if not exists public.notifications (
  id         bigint generated always as identity primary key,
  kind       text not null,
  title      text not null,
  body       text not null default '',
  link       text not null default '',
  site_id    uuid references public.sites(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists notifications_site on public.notifications(site_id, id desc);
create table if not exists public.notification_reads (
  user_id uuid primary key references public.cms_admins(user_id) on delete cascade,
  last_id bigint not null default 0
);

-- ---------- Hak akses ----------
do $$ begin
  if not exists (select from pg_roles where rolname = 'cms_app') then create role cms_app nologin; end if;
end $$;
revoke all on schema public from public;
grant usage on schema public to cms_app;
grant select, insert, update, delete on all tables in schema public to cms_app;
grant usage, select on all sequences in schema public to cms_app;
revoke execute on all functions in schema public from public;
grant execute on all functions in schema public to cms_app;

-- ---------- Isi awal ----------
insert into public.cms_authors (name, slug, title, url) values ('Rodhi Faisal Mufid', 'rodhi-faisal-mufid', 'HINAI Tech', '/about')
on conflict (slug) do nothing;

insert into public.cms_categories (name, slug, sort) values
  ('Website Development','website-development',1),('Digital Business','digital-business',2),('Teknologi','teknologi',3),
  ('Digital Marketing','digital-marketing',4),('SEO & Content Marketing','seo-content-marketing',5),
  ('UMKM & Entrepreneurship','umkm-entrepreneurship',6),('Pendidikan Digital','pendidikan-digital',7),
  ('Aplikasi & Software','aplikasi-software',8),('Tips & Tutorial','tips-tutorial',9),('News & Updates HINAI Tech','news-updates-hinai-tech',10)
on conflict do nothing;

insert into public.web_template_categories (name, slug, sort) values
  ('Business & Company Profile','business-company-profile',1),('Corporate & Enterprise','corporate-enterprise',2),('Landing Page','landing-page',3),
  ('Online Store & E-Commerce','online-store',4),('Restaurant & Cafe','restaurant-cafe',5),('Education & School','education-school',6),
  ('Personal & Portfolio','personal-portfolio',7),('Creative Agency','creative-agency',8),('Technology & Startup','technology-startup',9),
  ('Healthcare & Clinic','healthcare-clinic',10),('Property & Real Estate','property-real-estate',11),('Travel & Tourism','travel-tourism',12),
  ('Wedding & Event','wedding-event',13),('Organization & Community','organization-community',14),('Automotive','automotive',15),
  ('Finance & Consulting','finance-consulting',16),('Beauty & Fashion','beauty-fashion',17),('Hotel & Hospitality','hotel-hospitality',18),
  ('Construction & Architecture','construction-architecture',19),('Other & Custom','other-custom',20)
on conflict do nothing;

notify pgrst, 'reload schema';
