ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS home_hero_title text,
  ADD COLUMN IF NOT EXISTS home_hero_description text,
  ADD COLUMN IF NOT EXISTS footer_description text;

UPDATE public.site_settings
SET
  home_hero_title = COALESCE(home_hero_title, 'TERTAWA TERBADAK-BADAK'),
  home_hero_description = COALESCE(
    home_hero_description,
    'Orang-orang yang percaya bahwa komedi bisa menjadi ruang untuk berkarya, belajar, dan saling terhubung.'
  ),
  footer_description = COALESCE(
    footer_description,
    'Standupindo Pandeglang hadir untuk menjaga semangat stand-up comedy dan melahirkan generasi komika berikutnya.'
  )
WHERE id = 1;
