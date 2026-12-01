import { tool } from "@langchain/core/tools";
import { createAgent, initChatModel } from "langchain";
import * as z from "zod";

// Tools
const search = tool(({ query }) => `Search for ${query}`, {
  name: "search_info",
  description: "Search for information",
  schema: z.object({
    query: z.string().describe("Search query"),
  }),
});

const modelConfig = await initChatModel("gemini-3.5-flash-lite", {
  modelProvider: "google",
  temperature: 0,
});

const model = createAgent({
  model: modelConfig,
  tools: [search],
  systemPrompt:
    "You are a helpful Ai Assistant who answers the asked questions",
});

console.log(
  await model.invoke({
    messages: [
      {
        role: "human",
        content: "Hi",
      },
    ],
  }),
);
