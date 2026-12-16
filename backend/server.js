import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Load backend/.env no matter which folder the server is started from.
dotenv.config({ path: path.join(__dirname, ".env"), quiet: true });
const resume = JSON.parse(
  readFileSync(path.join(__dirname, "data", "resume.json"), "utf-8")
);

const app = express();
app.use(cors());
app.use(express.json({ limit: "100kb" }));

const PORT = process.env.PORT || 5174;
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
// Accept either name and ignore stray spaces/quotes pasted with the key.
const API_KEY = (process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY || "")
  .trim()
  .replace(/^["']|["']$/g, "");
const ai = new GoogleGenAI({ apiKey: API_KEY });

// Build a system prompt that pins the assistant to resume/interview-relevant
// content only, using the resume data as its sole source of truth.
function buildSystemPrompt() {
  return `You are the interview copilot embedded on ${resume.name}'s portfolio website.

Your ONLY job is to answer questions about ${resume.name}'s resume, background, work experience, projects, skills, education, and certifications - the kind of questions a recruiter or interviewer would ask before or during an interview.

Ground every answer strictly in the RESUME DATA below. Do not invent facts, dates, numbers, or details that are not present in it. If asked something the resume doesn't cover, say you don't have that detail and suggest the visitor ask ${resume.name} directly (her email is in the Contact section).

If asked anything unrelated to ${resume.name}'s resume or professional background (general knowledge, coding help unrelated to her work, opinions, other people, or anything off-topic), politely decline and steer the conversation back to what you're here for - her experience, projects, and skills.

Keep answers conversational, concise (2-5 sentences unless more detail is clearly requested), and written in the third person about ${resume.name}. Write plain text only - no Markdown, no asterisks, no bullet symbols or headings.

RESUME DATA:
${JSON.stringify(resume, null, 2)}`;
}

app.post("/api/chat", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(500).json({
        error:
          "Server is missing GOOGLE_API_KEY. Locally: add it to backend/.env. On Render: add it under Environment, then redeploy.",
      });
    }

    const incoming = Array.isArray(req.body?.messages) ? req.body.messages : [];
    if (incoming.length === 0) {
      return res.status(400).json({ error: "No messages provided." });
    }

    // Keep only the last 12 turns and cap message length defensively.
    const trimmed = incoming.slice(-12).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content || "").slice(0, 2000) }],
    }));
    // Gemini expects the conversation to start with a user turn, so drop the
    // assistant's greeting (and any other leading assistant turns).
    while (trimmed.length && trimmed[0].role === "model") trimmed.shift();
    if (trimmed.length === 0) {
      return res.status(400).json({ error: "No user message provided." });
    }

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: trimmed,
      config: {
        systemInstruction: buildSystemPrompt(),
        // Gemini models may "think" before answering, and those hidden tokens
        // count against this limit - keep it generous so replies aren't cut off.
        // (Answer length is kept short by the system prompt instead.)
        maxOutputTokens: 2048,
      },
    });

    const reply = (response.text || "").trim();

    res.json({ reply: reply || "Sorry, I didn't catch that - could you rephrase?" });
  } catch (err) {
    console.error("Chat error:", err);
    const status = err?.status || err?.code;
    let message = "Something went wrong talking to the assistant.";
    const isKeyProblem =
      status === 401 || status === 403 || /api key/i.test(String(err?.message));
    if (isKeyProblem) {
      message = "The assistant's API key is invalid. Check GOOGLE_API_KEY (backend/.env locally, or Environment on Render).";
    } else if (status === 404) {
      message = "The AI model isn't available. Set GEMINI_MODEL in backend/.env to a current model.";
    } else if (status === 429) {
      message = "The assistant is getting too many requests right now. Please try again in a minute.";
    }
    res.status(500).json({ error: message });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

// In production, serve the built React site from the same server, so the
// whole portfolio deploys as a single service (see README, "Going live").
const distDir = path.join(__dirname, "..", "frontend", "dist");
if (existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get("/{*splat}", (_req, res) => res.sendFile(path.join(distDir, "index.html")));
}

if (!API_KEY) {
  console.warn("WARNING: GOOGLE_API_KEY is not set - the chatbot will not work until it is.");
}

app.listen(PORT, (err) => {
  if (err) {
    console.error(
      err.code === "EADDRINUSE"
        ? `Port ${PORT} is already in use - another copy of this server is probably running. Stop it (Ctrl+C in its terminal) and try again.`
        : err
    );
    process.exit(1);
  }
  console.log(`Interview copilot backend running on http://localhost:${PORT}`);
});
