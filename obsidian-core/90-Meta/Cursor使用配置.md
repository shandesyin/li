---
title: Cursor 使用配置
type: 元/规范
status: published
created: 2026-10-04
updated: 2026-10-04
tags:
  - 元/工具
---

# Cursor 使用配置

> Cursor 是本库三层架构里的**第二层：AI 结构化加工层**。
> 它只负责加工 `10-Sources/` 与 `20-Notes/` 里的内容，产出落到 `30-Outputs/`。

---

## 一、安装信息

| 项 | 值 |
|---|---|
| 版本 | **3.23.12**（稳定版） |
| 主程序 | `%LOCALAPPDATA%\Programs\cursor\Cursor.exe` |
| 安装方式 | user-setup 用户级安装，**无需管理员权限** |
| 用户配置 | `%APPDATA%\Cursor\` |
| 规则与技能 | `~/.cursor/` + 库内 `.cursor/` |
| 界面语言 | **简体中文**（已配置，见第八节） |
| 会员 | **已开通**（2026-10-05 确认）；模型配置见第九节 |

---

## 二、第一次打开（三步）

1. **启动 Cursor** —— 开始菜单搜 `Cursor`，或双击桌面快捷方式
2. **登录账号** —— AI 功能必须登录（免费额度够日常用；用量大再考虑 Pro）
3. **打开知识库** —— `File → Open Folder` → 选 **`E:\Obsidian知识库`**
   > 也可以用命令行直接打开：`Cursor.exe "E:\Obsidian知识库"`

**⚠️ 一定要"打开文件夹"而不是"打开单个文件"** —— 只有打开整个库，规则文件才会生效。

---

## 三、规则是怎么自动生效的

打开库之后，以下配置**自动**起作用，不需要你手动开启：

| 文件 | 作用 | 生效方式 |
|---|---|---|
| `.cursor/rules/01-EHS结构化加工规范.mdc` | 读写边界、frontmatter 规范、反编造铁律、切片策略 | `alwaysApply: true` |
| `.cursor/rules/02-专家团调用规则.mdc` | 11 个可调用角色的调用方式与链路 | `alwaysApply: true` |
| `.cursor/rules/03-知识库操作守则.mdc` | 入库红线、分层归属、frontmatter 契约、搬运铁律 | `alwaysApply: true` |
| `.cursorignore` | 把 3.9 GB 附件与二进制挡在 AI 索引外 | 自动 |

**验证是否生效**：在 Cursor 里问一句「你看到的读写边界是什么」，
它应该答出「`10-Sources/` 和 `20-Notes/` 只读，只能写 `30-Outputs/`」。

---

## 四、怎么用（三种典型说法）

### 1. 让专家团干活
```
@90-Meta/专家团/05-事故案例与隐患排查专家团.md
处理 @10-Sources/个人知识库/workbuddy/案例/xxx.md，
输出案例卡 + 隐患清单，落到 30-Outputs/事故案例/
```

### 2. 直接下指令（不用 @）
```
用【03 培训课程设计】+【04 注安考点拆解】，
把 10-Sources 里 [[有限空间作业规范片]] 做成 45 分钟课件大纲，配套 10 道题
```

### 3. 纯加工，不指定角色
```
把 10-Sources/个人知识库/workbuddy/论文/xxx.md 提炼成 5 个培训可用的知识点，
带原文出处，写到 30-Outputs/知识结构化/
```

---

## 五、必须知道的三件事

### ① 它是海外服务，有数据出境问题
Cursor 的 AI 请求会发往其服务器。**自用素材可以；涉密或国央企客户项目不要放进去** ——
那类内容改用 WorkBuddy 加工（同样能读写这个库），或先脱敏。

### ② AI 产出必须复核
所有 AI 产出都带 `source_ai: true` / `reviewed: false`。
复核完把 `reviewed` 改成 `true`，或用 `90-Meta/scripts/audit-ai-outputs.ps1` 批量筛出未复核的。

### ③ 它改不了你的源事实
`10-Sources/` 与 `20-Notes/` 在规则里是**只读**的，加上 Git 兜底，
即使 AI 越界也能 `git restore` 找回。

---

## 六、可选设置建议

| 设置项 | 建议 | 原因 |
|---|---|---|
| 中文字体 | 调大到 15–16px | 长规范文档看着不累 |
| 自动保存 | 保持开启 | 配合 Git 提交 |
| Telemetry | 可关（设置里搜 privacy） | 减少数据外传 |
| 索引排除 | 保持 `.cursorignore` 现状 | 别手动加白名单放附件进来 |

---

## 七、和 WorkBuddy 的分工

| 场景 | 用谁 | 原因 |
|---|---|---|
| 连续加工、逐文件批处理 | **Cursor** | IDE 里上下文连续，改文件方便 |
| 带联网检索的任务（最新案例、最新政策） | **WorkBuddy** | 有联网与定时能力 |
| 涉密 / 涉客户项目 | **WorkBuddy** | 数据不出境 |
| 定时自动抓取 | **WorkBuddy** | Cursor 没有定时能力 |

两者共用同一个库、同一套规则、同一套专家团 —— **不冲突，可混用**。

---

## 八、界面切换为中文

> **当前状态：已生效**（2026-10-04 20:03 重启后，经文件级验证确认）。语言包已装、locale 已写，界面已是简体中文。

### 已做的两件事

| 步骤 | 内容 |
|---|---|
| ① 装中文语言包 | `ms-ceintl.vscode-language-pack-zh-hans` **v1.128.0**，落在 `~/.cursor/extensions/` |
| ② 写 locale 配置 | `~/.cursor/argv.json` 中加 `"locale": "zh-cn"`（权威位置）；另写 `%APPDATA%\Cursor\User\locale.json` 作兼容 |

### 生效方式

**完全退出 Cursor 再重新打开**（不是关窗口，要退出整个程序）。
重启后菜单栏、设置页、资源管理器、右键菜单等即变为中文。

### 验证：已确认生效（2026-10-04 20:03）

不看界面也能从文件层确认。本次重启后生成的两处产物：

| 判据 | 内容 |
|---|---|
| `%APPDATA%\Cursor\languagepacks.json` | 出现 `"zh-cn"` 键，`extensions` 指向 `ms-ceintl.vscode-language-pack-zh-hans` v1.128.0，`translations.vscode` 指向语言包的 `main.i18n.json` |
| `%APPDATA%\Cursor\clp\<hash>.zh-cn\` | 界面本地化缓存目录已生成（hash `1b66be4c…`） |

**注意**：这两处是**启动后延迟生成**的，刚启动瞬间查询可能为空，隔几秒再看。
环境为英语时不会生成 `clp`，所以「存在」是有效正向判据，「暂不存在」不构成失效证据。

### 如果哪天失灵，手动切一次就好

```
Ctrl + Shift + P  →  输入 Configure Display Language  →  选「中文(简体)」→ 重启
```

### ⚠️ 一个必须先说清的预期

**Cursor 自己的 AI 面板（Chat / Composer / Agent）不会被翻译，仍是英文。**
中文语言包只覆盖 VS Code 继承来的那部分界面（菜单、设置、文件树、终端、快捷键）。
Cursor 自研的 AI 交互区**没有中文包**，这是产品现状，不是你配置错了。
看到"菜单是中文、Chat 面板是英文"属于**正常且已到位**的状态。

### 换机器复现（一条命令）

```bash
# Cursor 自带 CLI，比在界面里点更可靠（不受市场页打不开影响）
"C:\Users\<用户名>\AppData\Local\Programs\cursor\resources\app\bin\cursor.cmd" \
  --install-extension MS-CEINTL.vscode-language-pack-zh-hans --force
```

### 踩坑记录

| 坑 | 说明 |
|---|---|
| **语言包版本必须匹配** | 语言包的 `engines.vscode` 必须落在 Cursor 底层版本内。本机 Cursor 3.23.12 的 `product.json → vscodeVersion = 1.128.0`，语言包要求 `^1.128.0`，恰好匹配。**装错版本会静默不激活** |
| 查底层版本要读 `product.json` | 不是 `package.json`（那里是 Cursor 自己的 3.23.12），要读 `resources/app/product.json` 的 `vscodeVersion` 字段 |
| 装完必须重启 | 语言包和 locale 都只在启动时加载 |

---

## 九、模型配置（会员开通后必做）

> 2026-10-05 配置。**会员开了不等于用上了** —— 默认模型仍然是一般档位，需要手动切换。

### 1. 切默认模型（最重要的第一步）

```
Ctrl + Shift + P  →  输入 "Cursor: Select Model"  →  选模型
```

或者在 Chat / Composer 面板底部的**模型下拉框**直接选。

**给 EHS 知识库加工场景的选型建议：**

| 场景 | 推荐档位 | 理由 |
|---|---|---|
| **加工规范条文、写课件脚本、事故复盘** | **最强推理档**（如 Claude Sonnet / GPT 高配） | 这类任务错不起 —— 条款号编错等于事故。宁可慢 |
| 日常问答、找文件、小改写 | 中等档 | 够用且快 |
| 补全（Tab 补全） | 默认小模型即可 | 走量，用大模型是浪费 |
| 长规范切片（GB 30871 这类） | 长上下文档 | 需要一次装下整章 |

**核心原则**：**加工层用强模型，检索层用快模型**。EHS 加工的错误代价远高于 token 成本。

### 2. Cursor 会员的两种计费模式（要知道自己在花什么）

| 模式 | 说明 | 什么时候用 |
|---|---|---|
| **订阅额度（先扣）** | 会员每月含固定额度，先用完它 | 默认走这条 |
| **按量付费（后扣）** | 超出后按 token 计费 | 大任务前留意用量 |

> 查看用量：`Cursor 官网 → Settings → Usage`，或界面里 `Ctrl+Shift+P → Cursor: Open Usage`。

### 3. 本库专门的两点省钱设置（已写入 settings.json）

- `search.exclude` / `files.watcherExclude` 已排除 `40-Attachments/`（3.9 GB）—— **AI 不会去索引课件二进制**，这是最大的一笔省
- `.cursorignore` 与上述设置是**双重保险**：`.cursorignore` 管 AI 上下文，`settings.json` 管搜索与文件监视

### 4. 验证模型真的生效了

在 Chat 里问：**「你现在是哪个模型？」** 或 **「请报告你的模型标识」**。
答不上来或答得含糊，多半是没选上 —— 回第 1 步重选。

---

## 十、权限白名单与用户级设置（2026-10-05 配置）

> 解决的问题：原本 `~/.cursor/cli-config.json` 里 **只允许 `ls` 一条命令**，AI 干任何活都弹窗，非常卡手。

### 1. 权限白名单（`~/.cursor/cli-config.json`）

**已放开的（allow）**：只读类命令 + 本库需要的写操作

| 类别 | 具体 |
|---|---|
| 读文件 | `ls` `cat` `head` `tail` `wc` `find` `grep` `rg`、`Read(**)` |
| Git 只读与本地提交 | `git status` `git diff` `git log` `git add` `git commit` `git branch` `git show` |
| 运行脚本 | `python` |
| 写入（仅限三处） | `Write(30-Outputs/**)`、`Write(00-Inbox/**)`、`Write(90-Meta/_audit/**)` |

**已显式禁止的（deny）** —— 把规则里的红线钉成硬约束：

| 禁止项 | 对应规则 |
|---|---|
| `Write(10-Sources/**)` | 源事实层只读 |
| `Write(20-Notes/**)` | 我的笔记只读 |
| `Write(.obsidian/**)` | Obsidian 配置不得改 |
| `Shell(rm -rf *)` | 禁止批量删除 |
| `Shell(git push --force*)` | 禁止强推 |
| `Shell(git reset --hard*)` | 禁止硬重置 |

> **设计意图**：**AI 在规则里说了不算，在权限里说了才算。** 规则是"请你不要"，权限是"你不能"。两层一起上。
> 落到 `30-Outputs/` 是唯一被允许的产出通道 —— 这正好和 `01` 规则里的「唯一输出落点」对齐。

**改完要重启 Cursor 才生效。**

### 2. 用户级设置（`%APPDATA%\Cursor\User\settings.json`）

原本只有 1 行（配色跟随系统），已补到 36 项。关键几组：

| 组 | 配了什么 | 为什么 |
|---|---|---|
| 中文友好 | 字号 15 / 行高 1.7 / 中文字体栈含微软雅黑 | 长规范文档看着不累 |
| Markdown | `wordWrap: on`、`updateLinksOnFileMove: always`、预览断行 | **移动文件时自动改链接** —— 对应"搬运铁律" |
| 索引瘦身 | `search.exclude` + `watcherExclude` 排除附件区 | 3.9 GB 二进制不进索引与监视，防卡防烧钱 |
| Git | `autofetch: false`、`confirmSync: true` | 用户明确说「Git 听指令，需要上传才上传」 |
| 保存 | 延迟自动保存 2 秒、UTF-8、LF | 配合 Git 提交 |

### 3. 落文件位置速查

```
%APPDATA%\Cursor\User\settings.json    ← 编辑器设置（36 项）
C:\Users\77257\.cursor\cli-config.json ← CLI/Agent 权限白名单
C:\Users\77257\.cursor\mcp.json        ← MCP 服务器配置（见第十一节）
E:\Obsidian知识库\.cursor\rules\       ← 库内规则（3 条，随库入库）
E:\Obsidian知识库\.cursorignore         ← AI 索引排除
```

---

## 十一、MCP 配置（2026-10-05）

### 1. 先说清：你**可能不需要** MCP

**MCP 的价值是「连接 Cursor 自己做不到的外部系统」**，不是"让 Cursor 能读文件"（打开文件夹它本来就会读）。

| 你想干什么 | 需要 MCP 吗 |
|---|---|
| 让 Cursor 读写本库 | ❌ 不需要 —— `Open Folder` 就够了 |
| 让 Cursor 记住库的规范 | ❌ 不需要 —— `.cursor/rules/` 已实现 |
| 让 Cursor 联网 | ❌ 不需要 —— 自带 Web 搜索 |
| 连 GitHub / 数据库 / 企业 IM / 内部 API | ✅ **必须**，这才值 |

> **判断标准**：如果不配 MCP，Cursor 是不是也能干？能 → 别配。加一层配置 = 加一个故障点。

### 2. 当前配置（已配 1 个，实测可用）

文件：`C:\Users\77257\.cursor\mcp.json`

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "E:\\Obsidian知识库",
        "C:\\Users\\77257\\WorkBuddy\\Claw"
      ]
    }
  }
}
```

**说明**：
- 这给 Cursor 一个**受限的文件系统访问器**，只授权上面两个目录
- **路径必须用双反斜杠 `\\`**（JSON 转义），写成 `E:\Obsidian...` 是错的
- `-y` 表示自动确认 npx 下载

**实测结论（2026-10-05）**：握手成功，返回 `secure-filesystem-server v0.2.0`。可用。

### 3. 环境依赖（本机已满足）

| 依赖 | 本机状态 |
|---|---|
| Node / npx | ✅ `C:\Users\77257\.workbuddy\binaries\node\versions\22.22.2-3\npx.cmd` |
| uvx（跑 Python 类 MCP） | ✅ `C:\Users\77257\.local\bin\uvx.exe` |

> ⚠️ **注意**：Cursor 启动 MCP 时用的是**它自己的环境变量**。如果 npx 不在系统 PATH 里，
> 要把 `"command"` 写成**完整路径**（如上表的 npx.cmd），而不是裸 `npx`。

### 4. 加新 MCP 的三步（简法）

**第 1 步**：往 `mcp.json` 的 `mcpServers` 里加一个键（不要覆盖已有的）

```json
"github": {
  "command": "npx",
  "args": ["-y", "@modelcontextprotocol/server-github"],
  "env": { "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_xxx" }
}
```

**第 2 步**：**完全重启 Cursor**（不是关窗口，要退出整个程序）

**第 3 步**：验证 —— 在 Chat 里问「你现在有哪些工具？」

### 5. 加 MCP 时的三条纪律

| 纪律 | 原因 |
|---|---|
| **一次只加一个** | 出问题时分不清是哪个的锅 |
| **先看它授权了什么范围** | 别给 AI 根目录写权限 |
| **加完立刻实测握手** | 配了不等于能跑，`npx` 首次下载会慢 |

### 6. 几个常用的 MCP（按需加，不要一次全上）

| 用途 | 包名 | 备注 |
|---|---|---|
| 文件系统（已配） | `@modelcontextprotocol/server-filesystem` | 限定目录最安全 |
| GitHub | `@modelcontextprotocol/server-github` | 需 PAT |
| 抓网页 | `@modelcontextprotocol/server-fetch` | Cursor 自带搜索，通常不必 |
| Obsidian 库直连 | `mcp-obsidian` | 需先在 Obsidian 装 Local REST API 插件 |

> **本库的建议**：只保留 `filesystem` 一个就够。你真正缺的不是工具通道，是消化率。
> 加 MCP 不会提高消化率 —— 那要靠 `30-Outputs/` 里多出成品。
