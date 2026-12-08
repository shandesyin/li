import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  description:
    "Content factory commander: assigns planner, writer, qa, and retro, then packages one issue.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
  tools: ["task"],
  hosting: {
    egressDomains: ["open.feishu.cn"],
    secretNames: ["FEISHU_APP_ID", "FEISHU_APP_SECRET", "FEISHU_WEBHOOK_SECRET"],
  },
});
