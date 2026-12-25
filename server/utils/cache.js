let redis = null;

export const getRedis = () => {
  if (!process.env.REDIS_URL || redis) return redis;
  import('ioredis').then(({ default: Redis }) => {
    redis = new Redis(process.env.REDIS_URL);
    redis.on('error', () => {});
  }).catch(() => {});
  return null;
};

export const cacheGet = async (key) => {
  const client = getRedis();
  if (!client) return null;
  try {
    return JSON.parse(await client.get(key));
  } catch {
    return null;
  }
};

export const cacheSet = async (key, value, seconds = 30) => {
  const client = getRedis();
  if (!client) return;
  try {
    await client.set(key, JSON.stringify(value), 'EX', seconds);
  } catch {}
};
