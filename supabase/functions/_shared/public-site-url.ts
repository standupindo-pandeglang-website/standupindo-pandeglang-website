const PRODUCTION_SITE_URL = 'https://standupindopandeglang.com';
const PRODUCTION_SITE_HOSTNAMES = ['standupindopandeglang.com', 'www.standupindopandeglang.com'];
const LOCAL_HOSTNAMES = ['localhost', '127.0.0.1'];

function isLocalHostname(hostname: string) {
  return LOCAL_HOSTNAMES.includes(hostname);
}

function isProductionHostname(hostname: string) {
  return PRODUCTION_SITE_HOSTNAMES.includes(hostname);
}

function isLocalSupabase() {
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  if (!supabaseUrl) return false;

  try {
    return isLocalHostname(new URL(supabaseUrl).hostname);
  } catch {
    return false;
  }
}

export function publicSiteUrl(requestOrigin?: string | null): string {
  if (requestOrigin) {
    try {
      const requestUrl = new URL(requestOrigin);
      if (requestUrl.origin !== requestOrigin.replace(/\/$/, '')
        || requestUrl.username || requestUrl.password
        || !['https:', 'http:'].includes(requestUrl.protocol)) {
        throw new Error('Origin request tidak valid.');
      }

      if (requestUrl.protocol === 'http:' && isLocalHostname(requestUrl.hostname) && isLocalSupabase()) {
        return requestUrl.origin;
      }
      if (requestUrl.protocol === 'https:' && isProductionHostname(requestUrl.hostname)) {
        return PRODUCTION_SITE_URL;
      }
    } catch {
      // Fall back to the configured site URL when the request Origin is invalid.
    }
  }

  const configuredUrl = Deno.env.get('PUBLIC_SITE_URL')?.trim();
  if (!configuredUrl) return PRODUCTION_SITE_URL;

  const url = new URL(configuredUrl);
  if (url.protocol === 'http:' && isLocalHostname(url.hostname) && !isLocalSupabase()) {
    return PRODUCTION_SITE_URL;
  }

  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && isLocalHostname(url.hostname) && isLocalSupabase())) {
    throw new Error('PUBLIC_SITE_URL harus menggunakan HTTPS.');
  }
  if (url.pathname !== '/' || url.username || url.password || url.search || url.hash) {
    throw new Error('PUBLIC_SITE_URL hanya boleh berisi URL dasar website.');
  }

  if (url.protocol === 'http:' && isLocalHostname(url.hostname) && isLocalSupabase()) {
    return url.origin;
  }
  if (!isProductionHostname(url.hostname)) {
    throw new Error(`PUBLIC_SITE_URL harus menggunakan domain ${PRODUCTION_SITE_HOSTNAMES[0]}.`);
  }

  return PRODUCTION_SITE_URL;
}
