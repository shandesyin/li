---
title: 连接 GitHub 指南
type: meta
status: published
created: 2026-10-04
---

# 连接 GitHub 指南

> 本地仓库已就绪（`main` 分支，2 次提交，2123 个文件）。**只差远程仓库与授权**这一步。
> 授权必须由你本人完成 —— `gh auth login` 是交互式设备码流程，无法代为执行。

---

## 前置提醒

首次推送 **约 738 MB**（含 359 MB 附件）。网络不畅时可能中途失败。若失败或太慢，建议先做轻仓库：

```bash
# 切为仅 Markdown（约 15 MB），推送秒完成
# 编辑 .gitignore 取消末尾【降级开关】注释块后执行：
cd /e/Obsidian知识库
git rm -r --cached 40-Attachments _backup
git commit -m "chore: 切换为仅 Markdown 轻仓库"
```

---

## 方案 A：用 gh CLI（装好 gh 后）

```bash
# 1. 授权（交互式，浏览器点一次）
gh auth login

# 2. 在库根目录创建私有仓库并推送
cd /e/Obsidian知识库
gh repo create obsidian-vault --private --source=. --remote=origin --push
```

---

## 方案 B：手动建仓库（不依赖 gh）

**第 1 步 · 网页建仓库**
打开 https://github.com/new
- Repository name：`obsidian-vault`（可自定）
- 可见性：**Private**
- **不要**勾选 Add README / .gitignore / license —— 否则首次推送会冲突

**第 2 步 · 绑定 remote 并推送**

```bash
cd /e/Obsidian知识库
git remote add origin https://github.com/<你的用户名>/obsidian-vault.git
git push -u origin main
```

推送时会弹出浏览器要求登录 GitHub（Git Credential Manager 自动接管），登录一次后续免密。

**若弹不出浏览器**，改用 PAT：

```bash
# 先去 github.com/settings/tokens 生成 classic token，勾选 repo 权限
git remote set-url origin https://<用户名>:<TOKEN>@github.com/<用户名>/obsidian-vault.git
git push -u origin main
# 推送成功后建议改回不带 token 的地址，token 交给凭据管理器保管
git remote set-url origin https://github.com/<用户名>/obsidian-vault.git
```

> 注意：不要把 token 写进 `.git/config` 后长期留存，也不要提交到仓库里。

---

## 验证

```bash
cd /e/Obsidian知识库
git remote -v          # 应显示 origin 的 fetch/push 地址
git log --oneline      # 应有 2 条提交
git status             # 应干净
```

---

## 日常同步

以后每次收工：

```powershell
powershell -ExecutionPolicy Bypass -File "E:\Obsidian知识库\90-Meta\scripts\git-sync.ps1"
```

---

## 可选 · 手机端

**方式一：Obsidian Mobile + obsidian-git 插件**
在 Obsidian 里安装社区插件 `Git`，填入仓库地址与 PAT，即可在手机上自动拉取/推送。

**方式二：GitHub App / 网页**
手机上直接看仓库里的 Markdown，只读够用。

> 手机端克隆 738 MB 会很慢 —— 这是第 6 节「降级开关」的现实理由。若以手机为主，建议先切轻仓库。
