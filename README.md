# content-factory on shandesyin/li

GitHub 源仓：https://github.com/shandesyin/li

这是内容工厂 Agent SDK 工程。电脑关机后仍要飞书指挥，必须：

1. 把本仓库 **push** 到 `shandesyin/li`
2. Cursor 账号有 **Team** 托管额度
3. `npx @grok/agent-sdk@0.7.8 deploy --dir . --ref <已推送的 SHA>`
4. 飞书事件改为 webhook，URL 用部署返回的  
   `https://<host>/<slug>/v1/channels/feishu`
5. `agent-sdk secret set <slug> FEISHU_APP_ID`（以及 `FEISHU_APP_SECRET`、`FEISHU_WEBHOOK_SECRET`）

本机仍可：`npx agent-sdk serve --dir . --mode single --dev --port 3100`
