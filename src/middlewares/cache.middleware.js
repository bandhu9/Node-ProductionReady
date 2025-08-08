const redisClient = require("../utils/redis.client");

const cache = (keyPrefix) => async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const cacheKey = `${keyPrefix}:${page}:${limit}`;

    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      return res.json(JSON.parse(cachedData));
    }

    // Override res.json to cache response data
    const originalJson = res.json.bind(res);
    res.json = (data) => {
      redisClient.setEx(cacheKey, 60, JSON.stringify(data)); // cache for 60 seconds
      return originalJson(data);
    };

    next();
  } catch (err) {
    console.error("Cache middleware error:", err);
    next();
  }
};

module.exports = cache;
