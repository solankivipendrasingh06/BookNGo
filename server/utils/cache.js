let redis = null;
let initPromise = null;

export const getRedis = async () => {
  if (!process.env.REDIS_URL) return null;
  if (redis) return redis;
  if (!initPromise) {
    initPromise = import('ioredis')
      .then(({ default: Redis }) => {
        const client = new Redis(process.env.REDIS_URL, { maxRetriesPerRequest: 1 });
        client.on('error', (err) => console.error('Redis error:', err.message));
        redis = client;
        return redis;
      })
      .catch(() => null);
  }
  return initPromise;
};

export const cacheGet = async (key) => {
  const client = await getRedis();
  if (!client) return null;
  try {
    const raw = await client.get(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const cacheSet = async (key, value, seconds = 30) => {
  const client = await getRedis();
  if (!client) return;
  try {
    await client.set(key, JSON.stringify(value), 'EX', seconds);
  } catch {}
};
