ALTER TABLE site_settings
  ADD COLUMN IF NOT EXISTS site_name text NOT NULL DEFAULT 'Standupindo Pandeglang',
  ADD COLUMN IF NOT EXISTS site_short_name text NOT NULL DEFAULT 'STANDUPINDO PANDEGLANG',
  ADD COLUMN IF NOT EXISTS logo_url text,
  ADD COLUMN IF NOT EXISTS brand_primary text NOT NULL DEFAULT '#000000',
  ADD COLUMN IF NOT EXISTS brand_hover text NOT NULL DEFAULT '#18181B',
  ADD COLUMN IF NOT EXISTS brand_accent text NOT NULL DEFAULT '#D4A72C';

UPDATE site_settings
SET
  site_name = COALESCE(NULLIF(site_name, ''), 'Standupindo Pandeglang'),
  site_short_name = COALESCE(NULLIF(site_short_name, ''), 'STANDUPINDO PANDEGLANG'),
  logo_url = COALESCE(NULLIF(logo_url, ''), '/assets/images/Standupindo%20Pandeglang%20Logo.png'),
  brand_primary = COALESCE(NULLIF(brand_primary, ''), '#000000'),
  brand_hover = COALESCE(NULLIF(brand_hover, ''), '#18181B'),
  brand_accent = COALESCE(NULLIF(brand_accent, ''), '#D4A72C')
WHERE id = 1;
