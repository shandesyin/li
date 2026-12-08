import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  description:
    "复盘：根据本刊质检结果，只写下一期最多三条改法。不改已定稿。",
});
