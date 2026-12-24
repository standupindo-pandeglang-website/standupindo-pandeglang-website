import { useCallback, useEffect, useRef, useState } from 'react';
import type { SiteSettings } from './types';
import { supabase } from './supabase';

const FALLBACK_SETTINGS: SiteSettings = {
  id: 1,
  site_name: 'Standupindo Pandeglang',
  site_short_name: 'STANDUPINDO PANDEGLANG',
  logo_url: '/assets/images/Standupindo%20Pandeglang%20Logo.png',
  brand_primary: '#18181B',
  brand_hover: '#292929',
  brand_accent: '#D4A72C',
  whatsapp_admin: '',
  whatsapp_admin_name: '',
  whatsapp_registration: '',
  whatsapp_registration_name: '',
  whatsapp_partnership: '',
  whatsapp_partnership_name: '',
  whatsapp_ticket: '',
  whatsapp_ticket_name: '',
  instagram_url: '',
  tiktok_url: '',
  youtube_url: '',
  address: 'Kabupaten Pandeglang, Banten',
  short_description: 'Orang-orang yang percaya bahwa komedi bisa menjadi ruang untuk berkarya, belajar, dan saling terhubung. Perjalanan ini menjadi fondasi bagi Standupindo Pandeglang untuk terus menjaga api stand-up comedy dan melahirkan generasi komika berikutnya.',
  home_hero_title: 'TERTAWA TERBADAK-BADAK',
  home_hero_description: 'Orang-orang yang percaya bahwa komedi bisa menjadi ruang untuk berkarya, belajar, dan saling terhubung.',
  footer_description: 'Perjalanan ini menjadi fondasi bagi Standupindo Pandeglang untuk terus menjaga api stand-up comedy dan melahirkan generasi komika berikutnya.',
  about_story_title: 'TERTAWA TERBADAK-BADAK',
  about_story_tagline: 'Komedi sebagai ruang untuk berkarya, belajar, dan saling terhubung.',
  about_story: `Orang-orang yang percaya bahwa komedi bisa menjadi ruang untuk berkarya, belajar, dan saling terhubung.

Perjalanan ini menjadi fondasi bagi Standupindo Pandeglang untuk terus menjaga api stand-up comedy dan melahirkan generasi komika berikutnya.`,
  affiliation_name: 'Standupindo',
  affiliation_website: 'https://standupindo.id/',
  affiliation_logo_url: '/assets/images/image.png',
  home_open_mic_ranking_enabled: true,
  merch_banner_image_url: null,
  merch_banner_title: '',
  merch_banner_description: '',
  merch_shop_url: '',
  merch_banner_enabled: false,
};

const SETTINGS_CACHE_TTL_MS = 60_000;
let cachedSettings: SiteSettings | null = null;
let settingsCachedAt = 0;
let settingsRequest: Promise<SiteSettings | null> | null = null;

async function loadSiteSettings(forceRefresh = false): Promise<SiteSettings | null> {
  if (!forceRefresh && cachedSettings && Date.now() - settingsCachedAt < SETTINGS_CACHE_TTL_MS) {
    return cachedSettings;
  }
  if (settingsRequest) return settingsRequest;

  const request = Promise.resolve(supabase.from('site_settings').select('*').eq('id', 1).maybeSingle())
    .then(({ data, error }) => {
      if (error) {
        console.error('Gagal memuat pengaturan website.', error);
        return cachedSettings;
      }
      if (!data) return cachedSettings;
      cachedSettings = { ...FALLBACK_SETTINGS, ...(data as Partial<SiteSettings>) };
      settingsCachedAt = Date.now();
      return cachedSettings;
    })
    .finally(() => {
      if (settingsRequest === request) settingsRequest = null;
    });
  settingsRequest = request;
  return request;
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(FALLBACK_SETTINGS);
  const [loading, setLoading] = useState(true);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  const applySettings = useCallback(async (forceRefresh = false) => {
    const data = await loadSiteSettings(forceRefresh);
    if (mounted.current && data) setSettings(data);
    if (mounted.current) setLoading(false);
  }, []);
  const refreshSettings = useCallback(() => applySettings(true), [applySettings]);

  useEffect(() => { void applySettings(); }, [applySettings]);

  return { settings, loading, refreshSettings };
}
