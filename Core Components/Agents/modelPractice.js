import { createAgent } from "langchain";
import * as z from "zod";

const Answer = z.object({
  summary: z.string(),
  confidence: z.number(),
});

const agent = createAgent({
  model: "groq:openai/gpt-oss-120b",
  tools: [],
  responseFormat: Answer,
});

const result = await agent.invoke({
  messages: [{ role: "user", content: "Summarize AI trends" }],
});

console.log(result.structuredResponse);
// { summary: "...", confidence: 0.8 }