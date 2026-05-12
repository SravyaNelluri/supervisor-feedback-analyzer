import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import samplesData from "./sampleTranscripts.json";
import "./style.css";

const API_URL = "http://localhost:5000/api/analyze";

function Section({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function App() {
  const [transcript, setTranscript] = useState("");
  const [selectedSample, setSelectedSample] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [rawResponse, setRawResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function loadSample(id) {
    setSelectedSample(id);
    const sample = samplesData.transcripts.find((item) => item.id === id);
    if (sample) {
      setTranscript(sample.transcript);
      setAnalysis(null);
      setError("");
    }
  }

  async function runAnalysis() {
    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setAnalysis(data.analysis);
      setRawResponse(data.rawResponse);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">DeepThought Assignment MVP</p>
        <h1>Supervisor Feedback Analyzer</h1>
        <p>
          Paste a supervisor transcript and generate a structured draft analysis using local Ollama.
        </p>
      </header>

      <div className="notice">
        <strong>Human review required:</strong> This tool gives a draft. The psychology intern must verify evidence, edit the score, and finalize the assessment.
      </div>

      <section className="card">
        <h2>Input Transcript</h2>

        <label className="label">Try sample transcript</label>
        <select value={selectedSample} onChange={(e) => loadSample(e.target.value)}>
          <option value="">Select a sample</option>
          {samplesData.transcripts.map((sample) => (
            <option key={sample.id} value={sample.id}>
              {sample.title} — expected {sample.expectedScoreHint}
            </option>
          ))}
        </select>

        <label className="label">Supervisor transcript</label>
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste supervisor call transcript here..."
        />

        <button onClick={runAnalysis} disabled={loading || transcript.trim().length < 50}>
          {loading ? "Analyzing with Ollama..." : "Run Analysis"}
        </button>

        {error && <p className="error">{error}</p>}
      </section>

      {analysis && (
        <div className="results">
          <Section title="Rubric Score">
            <div className="scoreBox">
              <div className="scoreNumber">{analysis.score?.value}</div>
              <div>
                <h3>{analysis.score?.label}</h3>
                <p><strong>Band:</strong> {analysis.score?.band}</p>
                <p><strong>Confidence:</strong> {analysis.score?.confidence}</p>
              </div>
            </div>
            <p>{analysis.score?.justification}</p>
          </Section>

          <Section title="Extracted Evidence">
            {analysis.evidence?.map((item, index) => (
              <div className="item" key={index}>
                <p className="quote">“{item.quote}”</p>
                <p><strong>Signal:</strong> {item.signal}</p>
                <p><strong>Dimension:</strong> {item.dimension}</p>
                <p>{item.interpretation}</p>
              </div>
            ))}
          </Section>

          <Section title="KPI Mapping">
            {analysis.kpiMapping?.map((item, index) => (
              <div className="item" key={index}>
                <h3>{item.kpi}</h3>
                <p><strong>Evidence:</strong> {item.evidence}</p>
                <p><strong>System or personal:</strong> {item.systemOrPersonal}</p>
              </div>
            ))}
          </Section>

          <Section title="Gap Analysis">
            {analysis.gaps?.map((item, index) => (
              <div className="item" key={index}>
                <h3>{item.dimension}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </Section>

          <Section title="Suggested Follow-up Questions">
            {analysis.followUpQuestions?.map((item, index) => (
              <div className="item" key={index}>
                <h3>{index + 1}. {item.question}</h3>
                <p><strong>Target gap:</strong> {item.targetGap}</p>
                <p><strong>Looking for:</strong> {item.lookingFor}</p>
              </div>
            ))}
          </Section>

          <Section title="Human Review Note">
            <p>{analysis.humanReviewNote}</p>
          </Section>

          <details className="raw">
            <summary>Developer view: raw LLM response</summary>
            <pre>{rawResponse}</pre>
          </details>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
