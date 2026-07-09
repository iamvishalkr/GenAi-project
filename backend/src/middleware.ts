import { Request, Response, NextFunction } from "express";
import { Message } from "./types.js";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

type RequestBody = {
  userName: string;
  messages: Message[];
};

// 8 REQ PER MIN
const MAX_REQ = 8;
const WINDOW_LIMIT = "60 s";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(MAX_REQ, WINDOW_LIMIT),
  analytics: true,
});

export const rateLimit = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Check if we are running in local development mode
  if (process.env.NODE_ENV === "development") {
    console.log("Dev Mode:");
    return next(); // Skip checks and proceed
  }

  const ip = req.ip || req.headers["x-forwarded-for"];
  if (!ip || (ip && typeof ip !== "string")) {
    return res.status(401).json({ error: `cannot find ip`, ip: ip });
  }
  console.log({ ip });
  const { success, limit, reset, remaining } = await ratelimit.limit(ip);
  const headers = {
    "X-RateLimit-Limit": limit.toString(),
    "X-RateLimit-Remaining": remaining.toString(),
    "X-RateLimit-Reset": reset.toString(),
  };

  if (!success) {
    res.set(headers);
    return res.status(429).json({ error: "Too Many Requests" }); // Stop execution here
  }
  next();
};
