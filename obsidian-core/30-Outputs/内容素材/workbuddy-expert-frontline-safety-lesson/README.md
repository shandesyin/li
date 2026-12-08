# 一线安全课专家（班课安）· WorkBuddy 专家包

单专家 Agent 包，用于上架 WorkBuddy 专家市场。目录名、`plugin.json` 的 `name` / `plugin` / `agentName`、以及 `agents/frontline-safety-lesson.md` 的文件名与 frontmatter `name` 四处一致。

## 包结构

```
frontline-safety-lesson/
├── .codebuddy-plugin/plugin.json
├── agents/frontline-safety-lesson.md
├── avatars/expert.png
└── README.md
```

识别目录必须是 `.codebuddy-plugin/`，不是 `.workbuddy-plugin/`。

## 上架前请改一处

`plugin.json` 里 `author` 目前只有姓名 `wenshan`。开放平台若要求邮箱，在作者对象里补 `"email": "你的邮箱"`。

头像规格：`avatars/expert.png`，512×512，PNG，单张不超过 500KB。

## 打包（不要把外层文件夹名打进去也行，关键是这四样在包根）

在 PowerShell 中，进入本目录的上一级后执行：

```powershell
Compress-Archive -Path .\frontline-safety-lesson\* -DestinationPath .\frontline-safety-lesson-1.0.0.zip -Force
```

得到的 zip 根目录应能直接看到 `.codebuddy-plugin`，而不是再套一层。

## 上传

1. 打开 [open.workbuddy.cn](https://open.workbuddy.cn) ，完成个人开发者认证（专家包个人认证即可）。
2. 创建业务类型「专家」，上传本 zip，不要解压再重压。
3. 市场分类应对 `09-OperationsHR`（运营人力 / 培训）。服务类目选培训相关；不要选需要办学许可证的教育办学类，除非你有证。
4. 提交审核，官方口径约 7 个工作日。

本包不含 Skill / MCP。专家只处理用户主动提供的对话和文件。
