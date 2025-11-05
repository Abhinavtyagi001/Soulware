import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-42b5f6a6/health", (c) => {
  return c.json({ status: "ok" });
});

// Save assessment endpoint
app.post("/make-server-42b5f6a6/save-assessment", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, userInfo, score, responses, severity, timestamp } = body;

    if (!userId || !userInfo || score === undefined) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const assessmentId = `assessment_${userId}_${Date.now()}`;
    const assessmentData = {
      id: assessmentId,
      userId,
      userInfo,
      score,
      responses,
      severity,
      timestamp: timestamp || new Date().toISOString(),
    };

    await kv.set(assessmentId, assessmentData);

    // Also save to user's assessment list
    const userAssessmentsKey = `user_assessments_${userId}`;
    const existingAssessments = await kv.get(userAssessmentsKey) || [];
    existingAssessments.push(assessmentId);
    await kv.set(userAssessmentsKey, existingAssessments);

    return c.json({ success: true, assessmentId });
  } catch (error) {
    console.error("Error saving assessment:", error);
    return c.json({ error: "Failed to save assessment", details: error.message }, 500);
  }
});

// Get user assessments
app.get("/make-server-42b5f6a6/assessments/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const userAssessmentsKey = `user_assessments_${userId}`;
    const assessmentIds = await kv.get(userAssessmentsKey) || [];
    
    const assessments = await kv.mget(assessmentIds);
    
    return c.json({ success: true, assessments });
  } catch (error) {
    console.error("Error fetching assessments:", error);
    return c.json({ error: "Failed to fetch assessments", details: error.message }, 500);
  }
});

Deno.serve(app.fetch);