---
title: 扣子与 Dify 短视频工作流对照
type: insight
status: draft
created: 2026-11-17
updated: 2026-11-17
tags:
  - domain/AI赋能安全
  - type/工具方法
  - source/AI产出
source: "桌面 一键生成视频工作流.txt；www.coze.cn workflowId 7699366002866733065"
source_ai: true
model: Cursor Grok 4.6
generated: 2026-11-17
derived_from:
  - "[[扣子工作流-视频口播架构]]"
  - "[[Dify一键短视频工作流]]"
reviewed: false
---

# 扣子那条流 vs 本机 Dify

桌面 `一键生成视频工作流.txt` 就是昨天扣子剪贴板（438955 字节，workflowId `7699366002866733065`）。输入只有 **选题 subject**，输出是 **剪映草稿 draft_id**。它是通用「狠人口播成片」，不是安全生产专用。

上一版导入 Dify 的「安全短视频一键出片」走的是知识库 → 事实卡 → 即梦提示词，和扣子不是一条河。

## 对照

| 段 | 扣子（桌面 TXT） | 已导入的安全生产流 | 新 DSL「一键生成短视频」 |
|---|---|---|---|
| 输入 | subject | topic + 形态 + 时长 | **subject**（对齐扣子） |
| 文案 | 豆包 2.0 pro 狠人口播 JSON | 安全事实卡+分镜 | **同一套系统提示词**（照妖镜/四步公式/`title`+`script`） |
| 清洗 / 18 字分句 | 代码节点 | 无 | Python 平移 |
| TTS | 流光剪辑语音合成 | 无 | **接不进来**（会员插件） |
| 四路专家 01–05 | Gemini 异步 + 轮询 60×60s | 无 | 四个并行 LLM + 兜底，**提示词原文迁入** |
| 剪映草稿 / 18 条预设 / 50 条素材 | add_preset / add_video / BGM | 无 | **接不进来**；结束节点吐 overlay JSON |
| 知识库 | 无 | 事故库 RAG | 不绑库（通用选题） |

## Dify 接得进来的

选题 → 狠人文案 → 清洗 → 分句 → 估算时间线 → 钩子师 / 结构师 / 对比师 / 金句师 → 兜底 → `package` JSON。

文件：`C:\Users\77257\Desktop\dify应用开发\一键生成短视频.yml`

导入后给所有 LLM 节点选同一个已接入模型。

## Dify 接不进来的（不是没搬，是平台没有这个插件）

流光剪辑会员：`create_draft`、`speech_synthesis`、`add_preset`、`add_video`、`add_audio`、签名素材 URL。这些只能继续在 `www.coze.cn` 跑，或以后用 HTTP 接到剪映/即梦。

> 仅供个人编排。预设 UUID 与会员插件属扣子侧商业件。
