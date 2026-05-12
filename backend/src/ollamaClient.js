export async function callOllama(prompt) {
  const model = process.env.OLLAMA_MODEL || "llama3.2";
  const ollamaUrl = process.env.OLLAMA_URL || "http://localhost:11434/api/generate";

  console.log("Sending prompt to Ollama...");

  const response = await fetch(ollamaUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      prompt,
      stream: false,
      options: {
        temperature: 0.1,
        num_predict: 700
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Ollama request failed with status ${response.status}`);
  }

  const data = await response.json();

  console.log("Ollama response received");

  return data.response;
}