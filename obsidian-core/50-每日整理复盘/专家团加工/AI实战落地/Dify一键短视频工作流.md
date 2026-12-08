---
title: Dify 一键短视频工作流（知识库驱动）
type: insight
status: draft
created: 2026-11-17
updated: 2026-11-17
tags:
  - domain/AI赋能安全
  - type/工具方法
  - source/AI产出
source: "无"
source_ai: true
model: Cursor Grok 4.6
generated: 2026-11-17
derived_from:
  - "[[扣子工作流-视频口播架构]]"
  - "[[实训营02第二天-Bingo直播笔记]]"
  - "[[00-内容体系]]"
reviewed: false
---

# Dify 一键短视频工作流

用你现有的 Dify 知识库当事实源，一次输入选题，产出可生成的短视频包。  
**Dify 只编排检索、文案、分镜和提示词。真正出片走本机即梦（扣积分），不走扣子会员插件。**

> 仅供培训/备考/方案参考。条款号、伤亡数字必须以检索原文为准；现场执行须结合企业实际并经安全负责人确认。

## 和扣子那条流的关系

扣子 `7699366002866733065` 是「选题 → 口播 → TTS → 五路字幕预设 → 剪映草稿」。绑死流光剪辑会员、硬编码 50 条签名素材。

本流是你在 `女娲云教室.doc` 后半写过的平替：**编排 Dify，生成即梦，剪辑自己接。** 不做 90 节点、不复制 01–05 提示词。

| | 扣子狠人口播 | 本 Dify 流 |
|---|---|---|
| 事实源 | 模型编 | 知识检索（可引用才写） |
| 出片 | 流光剪辑草稿 | 即梦 mp4 + 口播稿 |
| 画幅 | 1920×1080 | 培训案例 16:9；口播竖屏 9:16 |
| 一键 | 到 draft_id | 到「脚本+分镜+即梦提示词」；出片另开开关 |

## 开工前本机条件（10-22 实测过一次）

当时 Docker / Dify localhost 502、Ollama 未起。**工作流画好了也跑不了检索。** 先确认：

1. Dify 能打开（本机或云）
2. 知识库至少有「02-事故案例与隐患」可检索（法规库若仍无原文，法规引用一律走「原文未涉及」，不要硬编条款）
3. 本机即梦 CLI 已登录（出片时才需要）

## 产品形态（开始节点两个枚举）

| `video_type` | 给谁用 | 画面 | 音频 |
|---|---|---|---|
| `培训案例静默片` | PPT 案例位 | 16:9，720p，5s×2 段拼 10s | 无声，讲师口述 |
| `知识口播` | 短视频号 | 9:16，口播稿 + 分句 | 先出稿和分镜，TTS/剪映第二期再接 |

默认先跑 **培训案例静默片**（和库内 `视频提示词_豆包即梦版.md` 同一套）。

## 开始节点变量

| 变量 | 类型 | 说明 |
|---|---|---|
| `topic` | text，必填 | 选题，如「锂电叉车充电区热失控」 |
| `video_type` | select | `培训案例静默片` / `知识口播` |
| `duration_sec` | number | 10 / 15 / 30，默认 10 |
| `kb_scope` | select | `事故案例` / `法规标准` / `课件` / `全部` |
| `audience` | text | 默认「一线作业人员」 |
| `do_generate` | bool | 默认 false。true 才调出片 HTTP（扣即梦积分） |

## 画布节点（按这个顺序搭，约 12 个）

```
开始
 → 知识检索（按 kb_scope 勾库）
 → LLM-01 事实卡
 → 条件：facts_ok?
      ├─ 否 → 模板「缺事实，停」→ 结束（error）
      └─ 是 → LLM-02 口播/旁白脚本
            → LLM-03 分镜+即梦提示词
            → 代码-04 质检门（条款/伤亡必须出现在检索原文）
            → 条件：do_generate?
                 ├─ 否 → 结束（script + shots + prompts）
                 └─ 是 → 迭代 HTTP 即梦（最多 2 段）
                       → 结束（再加 submit_id / 本地路径）
```

### N1 知识检索

- 查询：`{{topic}} {{audience}} 事故经过 直接原因 纠正措施 相关条款`
- TopK：5；Score 阈值按你库实测（先 0.3，脏库宁少勿多）
- 库勾选映射：

| kb_scope | 勾这些（按你 9 库的现名） |
|---|---|
| 事故案例 | 02-事故案例与隐患 |
| 法规标准 | 01-法律法规与标准 |
| 课件 | 05-培训课件与课程 |
| 全部 | 02 + 01 + 05；不要默认勾 06-AI赋能、09-其他（脏） |

把检索结果全文放进变量 `kb_context`。

### N2 LLM-01 事实卡

系统提示词（可整段贴进 Dify）：

```
你是注册安全工程师视角的事实抽取器。只使用「知识库检索结果」。
检索里没有的字段写「原文未涉及」，禁止编造条款号、标准号、伤亡数字、企业名称。
输出严格 JSON：
{
  "title": "",
  "what_happened": "",
  "direct_causes": [],
  "corrective_actions": [],
  "citations": [{"doc":"","quote":"","clause":"原文未涉及"}],
  "casualty": "原文未涉及",
  "facts_ok": true,
  "block_reason": ""
}
facts_ok=false 的条件：检索为空，或无法说出一件可核对的事实。
涉及现场动作时不要写操作步骤当指令，只写「培训用描述」。
```

用户提示词：`选题：{{topic}}\n对象：{{audience}}\n检索：\n{{kb_context}}`

解析 JSON → `facts`；布尔 `facts_ok`。

### N3 条件：facts_ok

假：模板输出「知识库没有可引用事实，已停止出片。请换选题或先补文档。」结束。

### N4 LLM-02 脚本

培训案例静默片：只要「讲师旁白提纲」3–5 句，不要狠人口播腔。  
知识口播：`title` + `script` 口播正文，时长按 `duration_sec`（中文约 4.5 字/秒）。

```
根据事实卡写脚本。禁止新增事实卡没有的数字和条款。
video_type={{video_type}}；时长={{duration_sec}}秒。
JSON：
{"title":"","hook":"","script":"","talking_points":[],"disclaimer":"仅供培训参考，现场执行须结合企业实际并经安全负责人确认。"}
```

### N5 LLM-03 分镜 + 即梦提示词

骨架与库内即梦 SOP 对齐：写实工业、冷蓝、监控感、`无文字、无水印、无人受伤画面`。  
默认不要 seedance2.0。每段 5 秒。`duration_sec=10` → 正好 2 段（本机一次上限）。

```
把脚本拆成镜头。每镜：
shot_id, seconds(5), on_screen, motion, jimeng_prompt
jimeng_prompt 必须含：写实工业风格；冷蓝色调；真实监控摄像感；无文字、无水印、无人受伤画面。
禁止：血腥、尸体、明确伤亡画面、可识别真实厂名/人脸。
镜头数 = ceil(duration_sec/5)，最多 2（用户未口头加量时）。
JSON：{"ratio":"16:9或9:16","shots":[...]}
```

`培训案例静默片` → `ratio=16:9`；`知识口播` → `ratio=9:16`（先出提示词，竖屏素材第二期再铺）。

### N6 代码-04 质检门

Python 代码节点逻辑（伪代码，按 Dify 代码节点改）：

- 把 `facts` 的 `casualty`、每条 `citations.clause` 抽成字符串集合
- 脚本 + 提示词里若出现「死/亡/伤亡」或 `第X条` / `GB `，必须能在 `kb_context` 或事实卡里找到原文；否则删掉该数字/条款，改写「原文未涉及」
- 输出 `qc_ok`、`script_final`、`shots_final`、`qc_notes`

### N7 条件：do_generate

默认关。打开前必须在对话里看到积分余额（本机 `dreamina user_credit`），人口头同意再把 Dify 的开关打开。

HTTP 不要直连即梦网页。建议本机起一个只监听 127.0.0.1 的薄封装（PowerShell / 现成 `jimeng.ps1`），Dify HTTP 节点 POST：

```
POST http://127.0.0.1:8788/text2video
{"prompt":"...", "duration":5, "ratio":"16:9", "video_resolution":"720p"}
```

迭代：`shots_final`，最多 2 次。记下每段 `submit_id`。  
封装未就绪时，结束节点只吐提示词，用本机：

```
powershell -NoProfile -ExecutionPolicy Bypass -File <jimeng.ps1路径> video --prompt "..." 
```

（生成前先 `credit`，余额不够则停。）

### N8 结束节点

| 输出 | 含义 |
|---|---|
| `title` | 标题 |
| `facts` | 事实卡 JSON |
| `script` | 口播/旁白 |
| `shots` | 分镜 + 即梦提示词 |
| `qc_notes` | 质检改了什么 |
| `disclaimer` | 固定边界句 |
| `submit_ids` | 仅 do_generate=true |

## 发布成「一键」

1. 工作室 → 工作流 → 发布
2. 再包一层 **Chatflow**：用户只说选题；开始节点把 `video_type` 默认成培训案例静默片，`do_generate=false`
3. 需要出片时用户说「扣积分生成」，Chatflow 再调同一工作流且 `do_generate=true`
4. 对外 API：`POST /v1/workflows/run`，Bearer 用 Dify 密钥，不要写进库

## 明确不做（防做成扣子克隆）

- 不接流光剪辑 / VectCut 会员插件
- 不硬编码过期签名 mp4
- 不默认勾 06、09 两个脏库
- 不把古装/骷髅特效作业片当事故复原
- 不在工作流里删、改、移 Obsidian 库文件

## 验收（你点一次就能判）

1. 用「锂电叉车充电区火灾」跑，`facts.citations` 至少 1 条来自检索，不是空编
2. 把库停掉再跑，应走「缺事实，停」，不应仍出完整剧本
3. 脚本里若有条款号，能在 `kb_context` 里搜到同一串
4. `do_generate=false` 时零 HTTP、零扣分
5. 打开生成后，每段有 `submit_id`，mp4 落在约定目录

## 第二期（本周不搭）

知识口播的 TTS、BGM、字幕预设、剪映草稿。等培训案例静默片在 Dify 里跑通，再决定接本机 TTS 还是剪映。
