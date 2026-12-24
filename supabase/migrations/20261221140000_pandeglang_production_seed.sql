UPDATE public.site_settings
SET
  site_name = 'Standupindo Pandeglang',
  site_short_name = 'STANDUPINDO PANDEGLANG',
  logo_url = '/assets/images/Standupindo%20Pandeglang%20Logo.png',
  brand_primary = '#000000',
  brand_hover = '#18181B',
  brand_accent = '#D4A72C',
  whatsapp_admin = '',
  whatsapp_registration = '',
  whatsapp_partnership = '',
  whatsapp_ticket = '',
  whatsapp_admin_name = '',
  whatsapp_registration_name = '',
  whatsapp_partnership_name = '',
  whatsapp_ticket_name = '',
  instagram_url = '',
  tiktok_url = '',
  youtube_url = '',
  address = 'Kabupaten Pandeglang, Banten',
  short_description = 'Komunitas Standupindo Pandeglang untuk berkarya, belajar, dan tertawa bersama.',
  home_hero_title = 'TERTAWA TERBADAK-BADAK',
  home_hero_description = 'Komedi menjadi ruang untuk berkarya, belajar, dan saling terhubung di Pandeglang.',
  footer_description = 'Standupindo Pandeglang hadir untuk menjaga semangat stand-up comedy dan melahirkan generasi komika berikutnya.',
  about_story_title = 'TERTAWA TERBADAK-BADAK',
  about_story_tagline = 'Komedi sebagai ruang untuk berkarya, belajar, dan saling terhubung.',
  about_story = 'Standupindo Pandeglang adalah ruang untuk komika berkarya, belajar, dan tertawa bersama.'
WHERE id = 1;

UPDATE public.komika
SET
  bio = 'Profil sintetis untuk pengujian; nama dan detail ini bukan profil komika nyata.',
  instagram_url = NULL,
  tiktok_url = NULL,
  youtube_url = NULL
FROM (
  VALUES
    ('bambang-sinaga'),
    ('rina-pratama'),
    ('dimas-aryanto'),
    ('siti-marlina'),
    ('rizky-hidayat'),
    ('maya-lestari')
) AS demo(slug)
WHERE public.komika.slug = demo.slug;

UPDATE public.open_mics
SET
  title = 'Open Mic Demo Pandeglang #27',
  date = DATE '2027-01-09',
  venue = 'Venue Demo Pandeglang',
  location = 'Kabupaten Pandeglang, Banten',
  description = 'Jadwal sintetis untuk menguji pendaftaran Open Mic.',
  status = 'upcoming',
  registration_status = 'open',
  published = true
WHERE slug = 'open-mic-27';

UPDATE public.open_mics
SET
  title = 'Open Mic Demo Pandeglang #28',
  date = DATE '2027-01-23',
  venue = 'Venue Demo Pandeglang',
  location = 'Kabupaten Pandeglang, Banten',
  description = 'Jadwal sintetis untuk menguji pendaftaran Open Mic.',
  status = 'upcoming',
  registration_status = 'open',
  published = true
WHERE slug = 'open-mic-28';

UPDATE public.open_mics
SET
  title = 'Open Mic Demo Pandeglang #26',
  venue = 'Venue Demo Pandeglang',
  location = 'Kabupaten Pandeglang, Banten',
  description = 'Jadwal sintetis yang telah selesai untuk pengujian riwayat Open Mic.',
  status = 'completed',
  registration_status = 'closed',
  published = true
WHERE slug = 'open-mic-26';

UPDATE public.events
SET
  title = 'Comedy Night Demo Pandeglang #02',
  date = DATE '2027-01-16',
  venue = 'Venue Demo Pandeglang',
  location = 'Kabupaten Pandeglang, Banten',
  description = 'Event sintetis untuk menguji penjualan tiket.',
  status = 'upcoming',
  published = true,
  whatsapp_number = '',
  whatsapp_message = ''
WHERE slug = 'comedy-night-02';

UPDATE public.events
SET
  title = 'Comedy Night Demo Pandeglang #01',
  venue = 'Venue Demo Pandeglang',
  location = 'Kabupaten Pandeglang, Banten',
  description = 'Event sintetis yang telah selesai untuk pengujian arsip.',
  status = 'completed',
  published = true,
  whatsapp_number = '',
  whatsapp_message = ''
WHERE slug = 'comedy-night-01';

DELETE FROM public.event_tickets AS ticket
USING (
  SELECT
    id,
    row_number() OVER (PARTITION BY event_id, name ORDER BY created_at, id) AS position
  FROM public.event_tickets
  WHERE event_id IN (SELECT id FROM public.events WHERE slug = 'comedy-night-02')
) AS duplicate
WHERE ticket.id = duplicate.id
  AND duplicate.position > 1;
