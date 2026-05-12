import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { buildAnalysisPrompt } from "./prompt.js";
import { callOllama } from "./ollamaClient.js";
import { parseLLMJson } from "./parser.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const samplesPath = path.join(__dirname, "data", "sampleTranscripts.json");
const samples = JSON.parse(fs.readFileSync(samplesPath, "utf-8"));

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => {
  res.json({
    message: "Supervisor Feedback Analyzer backend is running",
    endpoints: ["/api/health", "/api/samples", "/api/analyze"]
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    ollamaModel: process.env.OLLAMA_MODEL || "llama3.2"
  });
});

app.get("/api/samples", (req, res) => {
  res.json(samples);
});

app.post("/api/analyze", async (req, res) => {
  try {
    const { transcript } = req.body;

    if (!transcript || transcript.trim().length < 50) {
      return res.status(400).json({
        error: "Please provide a supervisor transcript with at least 50 characters."
      });
    }

    const prompt = buildAnalysisPrompt(transcript);
    const rawResponse = await callOllama(prompt);
    const analysis = parseLLMJson(rawResponse);

    res.json({
      analysis,
      rawResponse
    });
  } catch (error) {
    console.error("Analyze error:", error);
    res.status(500).json({
      error: "Analysis failed. Check that Ollama is installed and running.",
      details: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});