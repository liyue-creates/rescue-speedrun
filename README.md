# 抢救式速通 · rescue-speedrun

临近期末、要汇报、临时接手陌生任务？把一堆资料交给 AI，一个晚上理成：

1. **全景地图**：所有知识点摊成一张图，点哪个都能看到它是什么、跟谁有关、在原文第几页
2. **带学路线**：按「最好懂」的顺序（不一定是讲义顺序）一站站带你过，难点做成点一下就演出来的互动课件
3. **原话对照**：原页放中间，翻译在能收起的抽屉里，右边逐页串讲；有课堂录音就还原老师原话，标出老师改口和考试提醒；只有录音没有讲义，就删掉闲聊、排出提纲
4. **核心考纲**：4–5 页 A4，拿着就能背

> 它不能让你成为专家，但能让你马上就能用。

## 怎么用

**任何 AI 都行**（豆包、Kimi、Claude、ChatGPT/Codex……）：

1. 把这个仓库链接发给它，再上传你的资料（PDF / PPT / 讲义 / 录音转写）
2. 说：「按这个仓库里的 SKILL.md，帮我抢救式速通这些资料」

资料少时它会直接在对话里带你过；资料多时它会用 `templates/workbench.html` 给你做一个学习工作台网页。

**支持自定义 Skill 的平台**：直接把整个文件夹作为技能导入。

## 文件

| 文件 | 用途 |
|---|---|
| `SKILL.md` | 全部做法（单独读它就够） |
| `templates/workbench.html` | 学习工作台网页模板 |
| `templates/course-data.example.js` | 工作台的数据格式 |
| `templates/trim.html` + `trim-data.example.js` | 只有录音时：删闲聊 + 提纲 |
| `references/classroom-restore.md` | 有课堂录音时的原话还原规则 |
| `examples/toy-photography/` | 示例：虚构的《摄影入门》3 章，打开 index.html 看四个页面怎么动 |
| `examples/media-lecture/` | 示例：一节 53 分钟的传媒课录音，删掉闲聊、排出提纲 |

示例打开方式：下载后双击 `examples/toy-photography/index.html`。
