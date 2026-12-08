import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  description:
    "质检：拦住无出处数字、对外承诺、签发口吻、销售话术。结论只能是通过或打回。",
});
