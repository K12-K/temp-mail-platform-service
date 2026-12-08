// services/redis.js
import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

// const redis = new Redis(process.env.REDIS_URL);
const redis = new Redis({
    host: process.env.REDIS_HOST,
    username: process.env.REDIS_USERNAME,
    password: process.env.REDIS_PASSWORD,
    maxRetriesPerRequest: null,
    port: process.env.REDIS_PORT,
});

redis.on("connect", () => {
  console.log("Redis connected");
});

redis.on("error", (err) => {
  console.error("Redis error:", err.message);
});

export default redis;