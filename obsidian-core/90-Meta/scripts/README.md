---
title: 同步与运维脚本说明
type: meta
status: published
created: 2026-10-04
---

# 脚本说明

> 所有 `.ps1` 脚本刻意**只用 ASCII 字符**编写。原因：Windows PowerShell 5.1 在没有 BOM 时按本地代码页读取脚本，脚本内含中文会被读乱，进而弄坏路径与提交信息。脚本内路径一律通过 `$PSScriptRoot` 反推，不硬编码中文路径。

## git-sync.ps1 —— 提交并推送

```powershell
# 自动生成时间戳提交信息
powershell -ExecutionPolicy Bypass -File "E:\Obsidian知识库\90-Meta\scripts\git-sync.ps1"

# 自定义提交信息
powershell -ExecutionPolicy Bypass -File "...\git-sync.ps1" -Message "note: add GB 30871 index"

# 只提交不推送
powershell -ExecutionPolicy Bypass -File "...\git-sync.ps1" -NoPush
```

行为：定位库根 → 校验提交身份 → `git add -A` → **大文件守卫**（>100MB 阻断、>50MB 警告）→ 提交 → 推送（无 remote 时只提交并提示）。

退出码：`0` 成功 / `1` 非仓库或身份缺失 / `2` 有大文件被阻断 / `3` 提交失败。

## audit-ai-outputs.ps1 —— 找出未复核的 AI 产出

```powershell
powershell -ExecutionPolicy Bypass -File "...\audit-ai-outputs.ps1"
powershell -ExecutionPolicy Bypass -File "...\audit-ai-outputs.ps1" -ShowAll
```

扫描 `30-Outputs/` 下所有 md，列出 frontmatter 里 `reviewed: false` 的文件。
复核无误后，把该文件的 `reviewed` 改为 `true`、补 `reviewed_by` 与 `reviewed_date`。

## hooks/pre-commit —— 提交前大文件守卫

防止误提交超大文件（GitHub 100MB 硬限）。

```bash
cp "90-Meta/scripts/hooks/pre-commit" .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
```

> 注意：`.git/hooks/` 不纳入版本控制，换机器后需重新安装一次。本目录里的副本就是安装源。

## 建议的日常节奏

| 频率 | 动作 |
|---|---|
| 随时 | Obsidian 里随手写，写进 `00-Inbox/` |
| 每天收工 | 跑一次 `git-sync.ps1` |
| 每周 | 清空 `00-Inbox/` 归位到 `20-Notes/` |
| 每周 | 跑 `audit-ai-outputs.ps1` 复核 AI 产出 |
