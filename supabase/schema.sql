create extension if not exists pgcrypto;

create table if not exists organizations (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 created_at timestamptz not null default now()
);

create table if not exists organization_members (
 organization_id uuid references organizations(id) on delete cascade,
 user_id uuid not null,
 role text not null default 'member' check (role in ('owner','admin','researcher','sales','analyst','viewer')),
 created_at timestamptz not null default now(),
 primary key (organization_id,user_id)
);

create table if not exists campaigns (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 name text not null,
 industry text,
 country text,
 city text,
 keywords text[] default '{}',
 status text not null default 'draft' check (status in ('draft','queued','running','paused','completed','failed')),
 min_score int not null default 65 check (min_score between 0 and 100),
 created_by uuid,
 created_at timestamptz not null default now()
);

create table if not exists businesses (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 name text not null,
 normalized_name text,
 industry text,
 website text,
 domain text,
 phone text,
 email text,
 city text,
 country text,
 address text,
 lead_score int check (lead_score between 0 and 100),
 source_name text,
 source_url text,
 source_record_id text,
 data_status text not null default 'review' check (data_status in ('review','qualified','rejected','suppressed')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists businesses_org_idx on businesses(organization_id);
create index if not exists businesses_domain_idx on businesses(domain);
create index if not exists businesses_name_idx on businesses(normalized_name);

create table if not exists contacts (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 business_id uuid references businesses(id) on delete cascade,
 full_name text,
 job_title text,
 created_at timestamptz not null default now()
);

create table if not exists contact_channels (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 contact_id uuid references contacts(id) on delete cascade,
 business_id uuid references businesses(id) on delete cascade,
 channel text not null check (channel in ('email','phone','whatsapp','website_form','social')),
 value text not null,
 normalized_value text,
 channel_type text,
 verification_status text not null default 'unknown' check (verification_status in ('verified','likely','catch_all','invalid','unknown')),
 confidence int check (confidence between 0 and 100),
 source_url text,
 source_name text,
 verified_at timestamptz,
 collected_at timestamptz not null default now(),
 unique (organization_id,channel,normalized_value)
);

create table if not exists source_records (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 business_id uuid references businesses(id) on delete cascade,
 source_name text not null,
 source_url text,
 source_record_id text,
 payload jsonb,
 collected_at timestamptz not null default now()
);

create table if not exists extraction_jobs (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 campaign_id uuid references campaigns(id) on delete set null,
 source_name text,
 job_type text not null,
 status text not null default 'queued' check (status in ('queued','running','completed','failed','cancelled')),
 input jsonb default '{}',
 output jsonb default '{}',
 error text,
 started_at timestamptz,
 finished_at timestamptz,
 created_at timestamptz not null default now()
);

create table if not exists enrichment_results (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 business_id uuid references businesses(id) on delete cascade,
 provider text not null,
 field_name text not null,
 field_value text,
 confidence int,
 source_url text,
 cost numeric(12,4) default 0,
 created_at timestamptz not null default now()
);

create table if not exists verification_results (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 channel_id uuid references contact_channels(id) on delete cascade,
 provider text,
 status text not null,
 score int,
 reason text,
 checked_at timestamptz not null default now()
);

create table if not exists lead_scores (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 business_id uuid references businesses(id) on delete cascade,
 score int not null check (score between 0 and 100),
 factors jsonb not null default '{}',
 scored_at timestamptz not null default now()
);

create table if not exists consent_records (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 business_id uuid references businesses(id) on delete cascade,
 contact_id uuid references contacts(id) on delete cascade,
 channel text,
 purpose text,
 status text not null default 'unknown' check (status in ('granted','withdrawn','unknown','not_required_review')),
 evidence_url text,
 evidence jsonb default '{}',
 recorded_at timestamptz not null default now()
);

create table if not exists suppression_list (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 channel text not null,
 normalized_value text not null,
 reason text,
 created_at timestamptz not null default now(),
 unique (organization_id,channel,normalized_value)
);

create table if not exists audit_logs (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 user_id uuid,
 action text not null,
 entity_type text,
 entity_id uuid,
 details jsonb default '{}',
 created_at timestamptz not null default now()
);

create table if not exists usage_records (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid references organizations(id) on delete cascade,
 provider text,
 operation text,
 units int default 1,
 cost numeric(12,4) default 0,
 created_at timestamptz not null default now()
);

-- RLS is enabled. Add organization membership policies after implementing auth context.
alter table organizations enable row level security;
alter table organization_members enable row level security;
alter table campaigns enable row level security;
alter table businesses enable row level security;
alter table contacts enable row level security;
alter table contact_channels enable row level security;
alter table source_records enable row level security;
alter table extraction_jobs enable row level security;
alter table enrichment_results enable row level security;
alter table verification_results enable row level security;
alter table lead_scores enable row level security;
alter table consent_records enable row level security;
alter table suppression_list enable row level security;
alter table audit_logs enable row level security;
alter table usage_records enable row level security;

-- NOTE: RLS is enabled with no client policies yet: access is denied by default.
-- For the MVP API, use the server-side service role only after validating the
-- authenticated user's organization membership. Never expose service-role secrets.
