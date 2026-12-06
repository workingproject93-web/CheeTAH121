const runtime = globalThis as typeof globalThis & {
  Deno: {
    env: { get(name: string): string | undefined };
    serve(handler: (request: Request) => Response | Promise<Response>): void;
  };
};

const supabaseUrl = runtime.Deno.env.get('SUPABASE_URL')?.replace(/\/+$/, '');
const serviceRoleKey = runtime.Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const botToken = runtime.Deno.env.get('TELEGRAM_BOT_TOKEN');
const adminChatId = runtime.Deno.env.get('TELEGRAM_ADMIN_CHAT_ID');
const resetPepper = runtime.Deno.env.get('RESET_CODE_PEPPER');
const siteUrl = runtime.Deno.env.get('SITE_URL');
const allowedOrigin = siteUrl ? new URL(siteUrl).origin : '';

const corsHeaders = (origin: string) => ({
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Vary': 'Origin'
});

function jsonResponse(origin: string, status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), 'Content-Type': 'application/json' }
  });
}

async function hmac(value: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(resetPepper!),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function serviceRequest(path: string, init: RequestInit = {}) {
  const response = await fetch(`${supabaseUrl}${path}`, {
    ...init,
    headers: {
      apikey: serviceRoleKey!,
      Authorization: `Bearer ${serviceRoleKey!}`,
      'Content-Type': 'application/json',
      ...init.headers
    }
  });
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(`SUPABASE_ADMIN_${response.status}`);
  }
  return result;
}

function settingsReady() {
  return Boolean(
    supabaseUrl && serviceRoleKey && botToken && adminChatId &&
    /^\d+$/.test(adminChatId) && resetPepper && resetPepper.length >= 32 && allowedOrigin
  );
}

function createCode() {
  const upperBound = Math.floor(0x1_0000_0000 / 10_000) * 10_000;
  const random = new Uint32Array(1);
  do {
    crypto.getRandomValues(random);
  } while (random[0] >= upperBound);
  return String(random[0] % 10_000).padStart(4, '0');
}

function normalizeDigits(value: string) {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0));
}

runtime.Deno.serve(async (request) => {
  const origin = request.headers.get('origin') || '';
  if (!settingsReady()) {
    return jsonResponse(origin, 500, { error: 'FUNCTION_NOT_CONFIGURED' });
  }
  if (origin !== allowedOrigin) {
    return jsonResponse(allowedOrigin, 403, { error: 'ORIGIN_NOT_ALLOWED' });
  }
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders(origin) });
  }
  if (request.method !== 'POST') {
    return jsonResponse(origin, 405, { error: 'METHOD_NOT_ALLOWED' });
  }

  let input: { action?: string; email?: string; code?: string; password?: string };
  try {
    input = await request.json();
  } catch {
    return jsonResponse(origin, 400, { error: 'INVALID_INPUT' });
  }

  const email = String(input.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return jsonResponse(origin, 400, { error: 'INVALID_INPUT' });
  }

  if (input.action === 'request') {
    const profiles = await serviceRequest(
      `/rest/v1/profiles?email=eq.${encodeURIComponent(email)}&select=id&limit=1`
    );
    if (!Array.isArray(profiles) || profiles.length === 0) {
      return jsonResponse(origin, 200, { ok: true });
    }

    const code = createCode();
    const codeHash = await hmac(`${email}:${code}`);
    const clientIp = request.headers.get('cf-connecting-ip') ||
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
    const issued = await serviceRequest('/rest/v1/rpc/issue_telegram_password_reset', {
      method: 'POST',
      body: JSON.stringify({
        target_email: email,
        target_code_hash: codeHash,
        target_expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
        target_ip_rate_key: await hmac(`ip:${clientIp}`),
        target_email_rate_key: await hmac(`email:${email}`)
      })
    });
    if (issued !== true) {
      return jsonResponse(origin, 429, { error: 'RATE_LIMITED' });
    }

    const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: adminChatId,
        text: `Password reset request\nAccount: ${email}\nCode: ${code}\nExpires in 10 minutes.`
      })
    });
    const telegramResult = await telegramResponse.json().catch(() => null);
    if (!telegramResponse.ok || !telegramResult?.ok) {
      await serviceRequest(`/rest/v1/telegram_password_resets?email=eq.${encodeURIComponent(email)}`, {
        method: 'DELETE'
      });
      return jsonResponse(origin, 502, { error: 'TELEGRAM_UNAVAILABLE' });
    }
    return jsonResponse(origin, 200, { ok: true });
  }

  if (input.action === 'verify' || input.action === 'reset') {
    const code = normalizeDigits(String(input.code || ''));
    const password = String(input.password || '');
    if (!/^\d{4}$/.test(code) ||
        input.action === 'reset' && (password.length < 8 || password.length > 128)) {
      return jsonResponse(origin, 400, { error: 'INVALID_INPUT' });
    }

    const profiles = await serviceRequest(
      `/rest/v1/profiles?email=eq.${encodeURIComponent(email)}&select=id&limit=1`
    );
    if (!Array.isArray(profiles) || profiles.length === 0) {
      return jsonResponse(origin, 400, { error: 'INVALID_CODE' });
    }

    const codeHash = await hmac(`${email}:${code}`);
    const verified = await serviceRequest(
      `/rest/v1/rpc/${input.action === 'verify' ? 'verify' : 'consume'}_telegram_password_reset`,
      {
        method: 'POST',
        body: JSON.stringify({ target_email: email, target_code_hash: codeHash })
      }
    );
    if (verified !== true) {
      return jsonResponse(origin, 400, { error: 'INVALID_CODE' });
    }

    if (input.action === 'verify') {
      return jsonResponse(origin, 200, { ok: true });
    }

    await serviceRequest(`/auth/v1/admin/users/${encodeURIComponent(profiles[0].id)}`, {
      method: 'PUT',
      body: JSON.stringify({ password })
    });
    return jsonResponse(origin, 200, { ok: true });
  }

  return jsonResponse(origin, 400, { error: 'INVALID_INPUT' });
});

export {};
