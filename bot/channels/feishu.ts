import { createHash, timingSafeEqual } from "node:crypto";
import { defineChannel, POST, publicEndpoint } from "@grok/agent-sdk/channels";
import * as z from "zod/v4";
import { replyFeishuText } from "../lib/feishu-reply.js";

type FeishuState = {
  chatId: string;
};

function verifyFeishu(raw: string, timestamp: string, nonce: string, signature: string): boolean {
  const key = process.env.FEISHU_WEBHOOK_SECRET;
  if (!key) return false;
  const expected = createHash("sha256")
    .update(timestamp + nonce + key + raw)
    .digest("hex");
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  } catch {
    return false;
  }
}

function textFromEvent(ev: Record<string, unknown>): { chatId: string; message: string; messageId?: string } | null {
  const event = (ev.event ?? ev) as Record<string, unknown>;
  const message = event.message as Record<string, unknown> | undefined;
  const chatId = String(message?.chat_id ?? event.chat_id ?? "");
  if (!chatId) return null;
  let text = "";
  const content = message?.content ?? event.content;
  if (typeof content === "string") {
    try {
      const parsed = JSON.parse(content) as { text?: string };
      text = parsed.text ?? content;
    } catch {
      text = content;
    }
  }
  const sender = event.sender as Record<string, unknown> | undefined;
  const senderType = String(sender?.sender_type ?? event.sender_type ?? "");
  if (senderType === "app" || senderType === "bot") return null;
  return {
    chatId,
    message: text,
    messageId: String(message?.message_id ?? event.message_id ?? ""),
  };
}

export default defineChannel<FeishuState>({
  state: { chatId: "" },
  auth: [publicEndpoint()],
  routes: [
    POST("/order", {
      description: "Local Feishu bridge (loopback).",
      bodySchema: z.object({
        chatId: z.string(),
        message: z.string(),
        messageId: z.string().optional(),
      }),
      handler: async (_request, { send, waitUntil, body }) => {
        waitUntil(
          send(body.message, {
            continuationToken: `feishu:${body.chatId}`,
            state: { chatId: body.chatId },
            title: `飞书 ${body.chatId.slice(0, 18)}`,
          }),
        );
        return new Response(null, { status: 202 });
      },
    }),
    POST("/", {
      description: "Feishu event webhook for Cursor hosting.",
      bodySchema: z.unknown(),
      handler: async (request, { send, waitUntil, body }) => {
        const raw = JSON.stringify(body ?? {});
        const payload = (body ?? {}) as Record<string, unknown>;
        if (payload.type === "url_verification" && typeof payload.challenge === "string") {
          return Response.json({ challenge: payload.challenge });
        }
        const ts = request.headers.get("x-lark-request-timestamp") ?? "";
        const nonce = request.headers.get("x-lark-request-nonce") ?? "";
        const sig = request.headers.get("x-lark-signature") ?? "";
        if (!verifyFeishu(raw, ts, nonce, sig)) {
          return new Response(null, { status: 401 });
        }
        const parsed = textFromEvent(payload);
        if (!parsed?.message) return new Response(null, { status: 200 });
        waitUntil(
          send(parsed.message, {
            continuationToken: `feishu:${parsed.chatId}`,
            state: { chatId: parsed.chatId },
            title: `飞书 ${parsed.chatId.slice(0, 18)}`,
          }),
        );
        return new Response(null, { status: 202 });
      },
    }),
  ],
  events: {
    async "message.completed"(event, channel) {
      if (event.data.finishReason === "tool_call" || event.data.text === "") {
        return;
      }
      const chatId = channel.state.chatId;
      if (!chatId) {
        return;
      }
      await replyFeishuText(chatId, event.data.text);
    },
  },
});
