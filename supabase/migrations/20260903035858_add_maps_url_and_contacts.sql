ALTER TABLE open_mics
  ADD COLUMN IF NOT EXISTS maps_url text;

ALTER TABLE events
  ADD COLUMN IF NOT EXISTS maps_url text;

UPDATE site_settings
SET
  whatsapp_admin = '',
  instagram_url = '',
  tiktok_url = '',
  youtube_url = '',
  address = 'Kabupaten Pandeglang, Banten'
WHERE id = 1;