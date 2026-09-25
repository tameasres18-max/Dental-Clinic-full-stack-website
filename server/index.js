import cors from "cors";
import express from "express";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, "data");
const submissionsFile = path.join(dataDir, "contact-submissions.json");

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  })
);
app.use(express.json());

async function ensureStorage() {
  await fs.mkdir(dataDir, { recursive: true });

  try {
    await fs.access(submissionsFile);
  } catch {
    await fs.writeFile(submissionsFile, "[]", "utf8");
  }
}

async function readSubmissions() {
  const raw = await fs.readFile(submissionsFile, "utf8");
  return JSON.parse(raw);
}

async function writeSubmissions(submissions) {
  await fs.writeFile(submissionsFile, JSON.stringify(submissions, null, 2), "utf8");
}

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body ?? {};

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "Name, email, and message are required.",
      });
    }

    const submission = {
      id: crypto.randomUUID(),
      name: String(name).trim(),
      email: String(email).trim(),
      message: String(message).trim(),
      submittedAt: new Date().toISOString(),
    };

    const submissions = await readSubmissions();
    submissions.push(submission);
    await writeSubmissions(submissions);

    console.log("New contact submission:", submission);

    return res.status(201).json({
      message: "Thanks for reaching out. Your message has been received.",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return res.status(500).json({
      message: "Unable to process the contact request right now.",
    });
  }
});

await ensureStorage();

app.listen(port, () => {
  console.log(`Portfolio API running on http://localhost:${port}`);
});
