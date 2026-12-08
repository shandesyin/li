---
title: "Copilot”安全工程智能体，.docx"
ima_media_id: "word_42b1fad01d512d85f2665a7040ddce28_dffe833e2fef7c5a9150c494305ed3cb0019ec01ff8009ae"
ima_kb: "注安师&安全生产培训讲师李文山的知识库"
ima_folder: "AI赋能安全培训"
media_type: "3"
source: "ima"
synced_at: "2026-09-30 08:11:34"
file: "10-Sources/个人知识库/AI赋能安全培训/Copilot”安全工程智能体，.docx"
tags:
  - ima-import
  - AI赋能安全
  - 已入库
status: "fulltext"
chars: 3166
ingested_at: "2026-10-01"
src_ext: "docx"
---

# Copilot”安全工程智能体，.docx

> 来源：ima「注安师&安全生产培训讲师李文山的知识库」/ AI赋能安全培训
> 原文归档：`10-Sources/个人知识库/AI赋能安全培训/Copilot”安全工程智能体，.docx`

---

今天这条学习线可以先定清楚：“Copilot”不是单一东西——你要做安全工程智能体，主要看两条路：

- Microsoft Copilot Studio / Security Copilot：低代码搭企业智能体，连 SharePoint、Defender、Sentinel、HSE 系统，适合做“安全员对话式助手”

- GitHub Copilot + 自定义 agent / skills / MCP：适合把 RCA / HAZOP / JSA / ETA 做成“工程工作流文件”，版本可控、可嵌知识库

下面给你一套今天就能照着练的学习地图。

一、先建立总框架：安全智能体 ≠ 让模型拍板

HAZOP / LOPA / JSA / ETA / RCA 的共同逻辑是：

结构化拆场景 → 找偏差/事件 → 追原因/后果 → 评屏障 → 出措施 → 人工确认

LLM 的角色应是：

- 草稿生成

- 访谈摘要

- 时间线整理

- 偏差清单补全

- 5-Why / 鱼骨图初稿

- 把记录映射到 ICAM / TapRooT / CCPS RBPS

- 写 CAPA 建议（按消除→替代→工程→行政→PPE）

不能让模型直接出“可接受风险结论”。AI 是调查员助理，不是 HAZOP 主席。

二、用 Copilot Studio 搭“安全分析智能体”的最小架构

1. 知识源

- 公司事故库 / 近失事件

- JSA 模板、操作规程、PID 摘要

- 化学品 SDS

- 设备台账、维修工单

- 法规： 《GB 30871》、AQ 标准、OSHA、CCPS、ICAM、TapRooT

- 历史 HAZOP 报告（脱敏）

2. 智能体角色切分（别做一个万能 Copilot）

智能体 干啥

RCA Agent 5-Why、时间线、贡献因素、ICAM 映射

JSA Agent 把作业拆步骤→每步危害→现有措施→补充控制

HAZOP Agent 按节点+参数生成偏差：无流量/逆流量/高温/高压/污染

ETA Agent 给定初始事件，展树枝：成功/失败/中间事件/后果

LOPA Agent 后果+触发条件+独立保护层计数（辅助，不直接定 SIL）

Report Agent 把前面结果拼成审核稿

Copilot Studio 里就是：Topic + Knowledge + Action + 人工确认节点。

三、JSA 智能体提示结构（可直接抄）

你是一名资深 EHS 工程师助手，协助编写 JSA，不替代审批人。

输入：作业名称、设备/装置、介质、操作步骤、人员资质、环境。

输出格式：

| 步骤 | 潜在危害 | 现有控制措施 | 剩余风险 | 建议补充措施 | 控制层级 |

控制层级顺序：消除>替代>工程控制>行政控制>PPE。

规则：

- 不编造设备参数

- 不确定写“需现场确认”

- 每步至少给 2 个危害假设

- 最后输出“需工艺/设备/电气专业确认项”

四、HAZOP 智能体怎么搭才不像胡说

HAZOP 最怕模型乱编“偏差—原因—后果”。

正确做法：引导式多步推理

1. 先列节点：反应釜 R-101、泵 P-201、储罐 T-301

2. 再列引导词：No / More / Less / Reverse / Part of / As well as / Other than

3. 再列参数：流量、温度、压力、液位、组成、相态

4. 模型只做：

- 生成“偏差候选”

- 标注“是否可信”

- 引用历史事故/规程

5. 专家打勾

研究结论：纯 prompt 能做 HAZOP 辅助，但幻觉不可避免；要配知识库 + 专家复核。

五、ETA / RCA 工作流

ETA 初始事件例子

初始事件：进料泵密封失效 → 可燃液体泄漏

模型展开：

- 点火源是否存在？

- 可燃气体探测是否动作？

- ESD 是否独立？

- 操作人员响应时间？

- 围堰/通风/防爆分区？

- 后果：池火 / 毒气扩散 / 环境污染

输出必须是树状：

初始事件

├─ 屏障成功 → 安全状态

├─ 屏障失效 → 中间事件

│    ├─ 点火 → 火灾

│    └─ 未点火 → 蒸气云聚集

RCA 提示

基于以下材料：访谈、工单、报警、许可、照片。

先建时间线（标记未知时间）。

再给 3 条竞争因果链，不许只给一条。

用 ICAM 分类：任务、人员、现场管理、组织系统。

最后给 CAPA，按控制层级排序，标“治本/治标”。

这比“你分析原因”强很多。

六、GitHub Copilot 路线（工程师向）

仓库里放：

.github/

├─ agents/

│   ├─ rca-analyst.agent.md

│   ├─ jsawriter.agent.md

│   ├─ hazop-assistant.agent.md

│   └─ eta-builder.agent.md

├─ instructions/

│   └─ process-safety.instructions.md

├─ skills/

│   ├─ jsabuilder/SKILL.md

│   ├─ hazop-deviation/SKILL.md

│   └─ rca-icam/SKILL.md

└─ copilot-instructions.md

"rca-analyst.agent.md" 示例：

---

name: RCA Analyst

description: 事故根因分析助手，处理访谈/工单/报警记录

tools: ['read','search']

---

你是过程安全 RCA 助手。

- 不假设未提供的事实

- 时间线和分析分开

- 用 5-Why / 鱼骨 / ICAM

- 输出可供安全经理审阅，不输出最终结论

这条路适合把安全分析方法变成可审计资产。

七、今天可落地练习（3 小时版）

1. 选一个真实小场景：「检修阀门时介质喷出」或「叉车进受限空间送料」

2. 让 Copilot 出 JSA 初稿

3. 再让同一个模型出 RCA 三竞争因果链

4. 再让模型把该场景写成 HAZOP 偏差：“More flow / Reverse flow / No level”

5. 再做 ETA：初始事件=软管脱落泄漏

6. 最后你以专家身份批注：哪些对、哪些幻觉、哪些要现场数据

产出物：

- 1 份 JSA 草稿

- 1 份 RCA 草稿

- 1 份 HAZOP 偏差表

- 1 份 ETA 树

- 1 份《AI 不可用边界清单》

八、企业里别踩的坑

- 把 PID/工艺参数喂给公网模型 → 泄密

- 模型写“风险可接受” → 违规

- 没有版本和审计日志 → 审核不认

- 没人工确认 → 出了事责任不清

- 知识库过期 → 模型按训练集胡答

- 一个智能体又做 JSA 又做 RCA 又做 HAZOP → 上下文乱、质量掉

如果你愿意，下一步我可以直接给你：

1. Copilot Studio 的 Topic/知识/Action 配置清单

2. JSA / HAZOP / ETA / RCA 四套中文系统提示词（可贴用）

3. 把历史事故库做成向量库 + 引用溯源的方案

4. 安全智能体“人工确认节点”和审计字段设计

你先选一个，我接着往下拆。
