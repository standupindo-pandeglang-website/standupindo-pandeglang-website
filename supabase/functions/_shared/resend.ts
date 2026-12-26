const RESEND_SENDER_DOMAIN = 'standupindopandeglang.com';
const DEFAULT_RESEND_FROM_EMAIL = `noreply@${RESEND_SENDER_DOMAIN}`;

export function resendFromAddress(): string {
  const configured = Deno.env.get('RESEND_FROM_EMAIL')?.trim() || DEFAULT_RESEND_FROM_EMAIL;

  if (!/^[^<>@\s]+@[^<>@\s]+\.[^<>@\s]+$/i.test(configured)) {
    throw new Error('RESEND_FROM_EMAIL harus berisi alamat email yang valid.');
  }
  if (!configured.toLowerCase().endsWith(`@${RESEND_SENDER_DOMAIN}`)) {
    throw new Error(`RESEND_FROM_EMAIL harus menggunakan domain ${RESEND_SENDER_DOMAIN}.`);
  }

  return `Standupindo Pandeglang <${configured}>`;
}

export async function resendErrorMessage(response: Response, secrets: string[] = []): Promise<string> {
  const payload = await response.clone().json().catch(() => null) as { message?: unknown; error?: unknown } | null;
  let message = typeof payload?.message === 'string'
    ? payload.message
    : typeof payload?.error === 'string' ? payload.error : '';

  for (const secret of secrets) {
    if (secret) message = message.split(secret).join('[redacted]');
  }
  message = message
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[alamat email]')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, 240);

  return `Resend HTTP ${response.status}${message ? `: ${message}` : ''}`;
}
