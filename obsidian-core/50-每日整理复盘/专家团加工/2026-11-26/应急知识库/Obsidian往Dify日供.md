---
title: Obsidian往Dify日供渠道
type: insight
status: draft
created: 2026-11-26
updated: 2026-11-26
tags:
  - domain/应急管理
  - type/工具方法
  - source/AI产出
source: "无"
source_ai: true
model: Cursor Grok 4.6
generated: 2026-11-26
reviewed: false
derived_from:
  - "[[安全生产应急知识库建设工作流]]"
  - "[[00-应急管理知识库架构]]"
---

# Obsidian → Dify 日供渠道

每天自动扫描本库应急相关笔记，有新料就投给 **安全生产应急知识库建设工作流**。只供建设流切片，**不自动写入**正式分库。密钥不进本库。

与 WB 的阶段分工见 [[与WorkBuddy流转对标]]：WB 进 Inbox，CU 19:00 消化后再日供；**不扫 `00-Inbox`**（供稿规范：待分诊不进向量库）。

## 链路

```
30-Outputs（成品）
专家团加工（仅 reviewed: true）
        ↓  每天 20:50 日检（哈希未见过）
obs_feed.py  →  POST http://127.0.0.1/v1/workflows/run
        ↓  来源智能体 = Obsidian日供
建设工作流 → kb_packet（切片，不入库）
        ↓  人抽检 / 周日人闸 +【确认执行】
Dify 正式分库
```

## 本机落点（库外）

| 项 | 值 |
|---|---|
| 脚本 | `C:\Users\77257\dify\kb-pipeline\obs_feed.py` |
| 计划任务 | `Dify-Obsidian-Feed` 每天 **20:50** |
| 应用 | `4ec4f0a7-d7da-4039-85a1-e478ee94e7a5`（已发布） |
| 工作室 | http://127.0.0.1/app/4ec4f0a7-d7da-4039-85a1-e478ee94e7a5/workflow |
| 密钥 | 用户环境 `DIFY_INGEST_API_KEY` 与 `kb-pipeline\.env` |
| 去重账 | `kb-pipeline\obs-feed-seen.json` |
| 运行日志 | `kb-pipeline\logs\run-YYYY-MM-DD.log` |

## 扫描规则

- 只收 `.md`；应急关键词命中才送（应急/预案/演练/事故/危化/有限空间等）。
- **30-Outputs 优先**；专家团加工只收 `reviewed: true`。不扫 Inbox / Sources / Notes。
- 跳过：Inbox 以外的元目录、实训营跟课夹、日供清单自身、字段模板、协作通道、附件。
- 每天最多 **5** 篇；正文截到约 7500 字。失败不记已见，次日再试。
- 手工干跑：`python C:\Users\77257\dify\kb-pipeline\obs_feed.py --dry-run`
- 立即投递：同上加 `--send`

当日清单：[[Obsidian日供-2026-11-26]]

试投已成功一篇：`30-Outputs/事故案例/专案-嘉方电力7-9触电瞒报提级.md`（工作流 `succeeded`）。

> 仅供培训/备考/知识库初稿，入库前须抽检。现场执行须经安全负责人确认。
