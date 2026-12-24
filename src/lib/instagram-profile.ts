export interface InstagramProfile {
  href: string;
  handle: string;
}

const INSTAGRAM_HOSTS = new Set(['instagram.com', 'www.instagram.com']);

export function getInstagramProfile(value: string | null | undefined): InstagramProfile | null {
  let input = value?.trim() ?? '';
  if (!input) return null;

  if (input.startsWith('@')) input = input.slice(1);

  let url: URL;
  try {
    if (/^(?:https?:\/\/|www\.|instagram\.com\/)/i.test(input)) {
      url = new URL(input.startsWith('www.') || input.startsWith('instagram.com/')
        ? `https://${input}`
        : input);
    } else {
      url = new URL(`https://www.instagram.com/${input.replace(/^\/+|\/+$/g, '')}/`);
    }
  } catch {
    return null;
  }

  if (url.protocol !== 'https:' || !INSTAGRAM_HOSTS.has(url.hostname.toLowerCase()) || url.username || url.password) return null;

  const handle = url.pathname.split('/').filter(Boolean)[0];
  if (!handle || !/^[a-zA-Z0-9._]+$/.test(handle)) return null;

  return {
    href: `https://www.instagram.com/${handle}/`,
    handle: `@${handle}`,
  };
}
