
import {Ratelimit} from "@upstash/ratelimit"
import {Redis} from "@upstash/redis"

import dotenv from "dotenv"

dotenv.config();

const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

const noOpRateLimit = {
    limit: async () => ({ success: true, remaining: Infinity, reset: 0 }),
};

const ratelimit = redisUrl && redisToken
    ? new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.slidingWindow(100, "60 s"),
      })
    : noOpRateLimit;

export default ratelimit;