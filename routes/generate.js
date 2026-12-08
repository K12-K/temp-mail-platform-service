// routes/generate.js
import express from "express";
import redis from "../services/redis.js";
import { generateEmail } from "../utils/generateEmail.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("GENERATE API CALLED")
    const { visitorId, isForced } = req.body;

    let currentEmail = await redis.get(`visitor:${visitorId}`);
    let email = currentEmail;

    if (!currentEmail || isForced) {
      email = generateEmail();

      await redis.set(`visitor:${visitorId}`, email, "EX", 43200); // 10 min = 600 || EXPERIMENTAL PURPOSE 12 hours visitor expiry

      // store metadata (optional but recommended)
      await redis.set(
        `inbox_meta:${email}`,
        JSON.stringify({
          createdAt: Date.now(),
        }),
        "EX",
        600 // 10 min expiry
      );
    }

    res.json({ email });
  } catch (err) {
    console.error("GENERATE Redis SET failed:", err);

    return res.status(500).json({
      success: false,
      message: "Unable to save email. Please try again."
    });
}
});

export default router;