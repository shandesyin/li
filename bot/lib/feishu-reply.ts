/**
 * Reply to a Feishu chat via Open API. Works on Cursor hosting
 * (no local lark-cli.exe). Secrets from env / deployment secrets.
 */
const COMMAND_GROUP = "oc_a7513571fe92a5dceee636cd5476360d";
const CURSOR_CHAT = "oc_a121f585a57ba70354b10c8854bdc252";

type TokenCache = { token: string; exp: number };
let tokenCache: TokenCache | null = null;

async function tenantToken(): Promise<string> {
  const now = Date.now();
  if (tokenCache && tokenCache.exp > now + 60_000) return tokenCache.token;
  const app_id = process.env.FEISHU_APP_ID;
  const app_secret = process.env.FEISHU_APP_SECRET;
  if (!app_id || !app_secret) {
    throw new Error("FEISHU_APP_ID / FEISHU_APP_SECRET unset");
  }
  const res = await fetch("https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ app_id, app_secret }),
  });
  const json = (await res.json()) as { code?: number; tenant_access_token?: string; expire?: number; msg?: string };
  if (!json.tenant_access_token) {
    throw new Error(`feishu token: ${json.msg ?? res.status}`);
  }
  tokenCache = {
    token: json.tenant_access_token,
    exp: now + (json.expire ?? 7200) * 1000,
  };
  return tokenCache.token;
}

export async function replyFeishuText(chatId: string, text: string): Promise<void> {
  const body = text.length > 3500 ? `${text.slice(0, 3500)}\n…（已截断）` : text;
  const dest = chatId === CURSOR_CHAT ? COMMAND_GROUP : chatId;
  const token = await tenantToken();
  const res = await fetch(
    "https://open.feishu.cn/open-apis/im/v1/messages?receive_id_type=chat_id",
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        receive_id: dest,
        msg_type: "text",
        content: JSON.stringify({ text: body }),
      }),
    },
  );
  if (!res.ok) {
    throw new Error(`feishu send ${res.status}`);
  }
}
