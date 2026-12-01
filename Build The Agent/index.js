import { createAgent, initChatModel } from "langchain";

// Tools

const modelConfig = await initChatModel("gemini-3.5-flash-lite", {
  modelProvider: 'google',
  temperature: 0,
})

const model = createAgent({
  model: modelConfig,
  tools: []
})