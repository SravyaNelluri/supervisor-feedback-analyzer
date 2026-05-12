export function parseLLMJson(rawText) {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Empty response from LLM");
  }

  try {
    return JSON.parse(rawText);
  } catch {
    const firstBrace = rawText.indexOf("{");
    const lastBrace = rawText.lastIndexOf("}");

    if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
      throw new Error("LLM did not return JSON");
    }

    const jsonBlock = rawText.slice(firstBrace, lastBrace + 1);
    return JSON.parse(jsonBlock);
  }
}
