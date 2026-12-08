// services/redis.js
import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

// const redis = new Redis(process.env.REDIS_URL);
const redis = new Redis({
    host: process.env.REDIS_HOST,
    username: process.env.REDIS_USERNAME,
    password: process.env.REDIS_PASSWORD,
    // maxRetriesPerRequest: null,
    port: process.env.REDIS_PORT,

    // Upstash TCP requires TLS
    tls: {},

    // Connection settings
    connectTimeout: 10000,
    commandTimeout: 5000,
    maxRetriesPerRequest: 2,

    retryStrategy(times) {
        return Math.min(times * 1000, 5000);
    }
});


redis.on("connect", () => {
  console.log("Redis TCP connected");
});

redis.on("ready", () => {
  console.log("Redis ready to accept commands");
});

redis.on("reconnecting", (delay) => {
  console.log(`Redis reconnecting in ${delay}ms`);
});

redis.on("error", (err) => {
  console.error("Redis error:", err.message);
});

redis.on("close", () => {
  console.log("Redis connection closed");
});

export default redis;