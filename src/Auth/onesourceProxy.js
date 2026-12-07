const ONESOURCE_HOSTS = new Set([
  'onesource.informed.pro',
  '192.168.0.78:5000',
]);

export function rewriteOnesourceRequest(config) {
  const rawUrl = config.url || '';
  if (!/^https?:\/\//i.test(rawUrl)) return config;

  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return config;
  }

  if (!ONESOURCE_HOSTS.has(parsed.host) || !parsed.pathname.startsWith('/api/')) {
    return config;
  }

  const backendBase = (process.env.REACT_APP_API_KEY_NEW_DESIGN || '').replace(/\/$/, '');
  if (!backendBase) return config;

  config.url = `${backendBase}/onesource-api${parsed.pathname}${parsed.search}`;
  config.baseURL = undefined;
  return config;
}
