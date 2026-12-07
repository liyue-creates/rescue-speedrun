# 抢救式速通 2.0｜一个晚上速通陌生领域

把课件、讲义、课堂转写或项目文档交给 AI，先看清整份资料里有哪些内容、它们怎么联系，再把时间留给你还没弄懂的部分。讲到关键结论，随时能翻回原文，看看条件、例子和推导过程。

## 安装或更新

在支持从 GitHub 安装 Skill 的工具里发送下面这句。用电脑版豆包时，进入「豆包工作」。

> 帮我安装这个 Skill：https://github.com/liyue-creates/rescue-speedrun

也可以[下载当前正式版 ZIP](https://github.com/liyue-creates/rescue-speedrun/archive/refs/heads/main.zip)，按工具要求导入 ZIP，或解压后选择包含 `SKILL.md` 的文件夹。已经装过旧版的用户，请从原链接更新或重新导入。打开技能目录中的 `SKILL.md`，版本应为 **2.0.0**。

没有安装功能时，把 `SKILL.md` 和相关的 `references` 文件附在对话里，告诉 AI 按文件里的方法带你学。网页生成、文件保存和脚本执行取决于所用工具的能力。

## 把资料发过去，就能开始

> 用这个 Skill 帮我复习。后天考试，我有两个晚上。先给我看完整的思维导图，标出哪些可以一起学，哪些要重点花时间。学过的地方我会告诉你。

也可以只说「先给我看主干，等我问到再展开」。把要准备的考试换成汇报、项目交接，学习安排也会跟着变。已经有明确要求就直接说，形式和进度都可以中途调整。

<img src="assets/map.png" alt="知识地图示例" width="100%">

## 这套方法怎么用

**先看全貌。** AI 先读资料，在能保存文件时整理可检索的 Markdown 底稿、原页和索引。知识地图把散在不同章节的内容连起来，说明谁是谁的前提、哪些放在一起更容易懂。★ 标出值得花时间的地方。可以让它把整理好的底稿一起交给你，留着下次用。

**边聊边学。** 按你的基础和时间调整顺序，具体讲解跟着资料里的证据和推理。如果某一步跟不上，直接打断它。也可以说「前面我会，帮我对照原文讲讲这两个结论的条件差在哪儿」。

**想看得更直观时。** 可以先和 AI 商量怎样记、怎样画。想自己操作就说「把刚才那一小段做成互动演示」。根据你要弄清的关系，它可以用同一组材料做分类对照、拆开推导、展示参数变化，或按你的想法设计别的做法。

**想要网页时。** 说「做成网页版学习工作台」。一边看图、试操作、翻原文，一边在原对话里问。离线页面不会自动传递点击记录，需要时把问题带回对话，让 AI 更新当前部分。

<img src="assets/route.png" alt="学习顺序与原页对照示例" width="100%">
<img src="assets/lab.png" alt="互动课件示例" width="100%">

**结束时。** 可以要一份带页码的复习提纲、汇报依据或交接清单。资料缺页、识别异常或说法矛盾时，请对照原件核实。

## 文件与示例

- [主说明](SKILL.md) · [备课](references/备课.md) · [建图](references/建图.md) · [讲解](references/怎么讲.md) · [课堂原话](references/classroom-restore.md)
- [互动设计](references/难点课件.md) · [工作台](references/工作台.md) · [按章更新](references/对话带学与按章生成.md)
- 下载后打开 `examples/toy-photography/index.html` 可试用虚构的摄影示例，页图为占位图。只有转写时可参考 `examples/media-lecture/index.html`。
- `templates/` 存放网页模板和数据格式。可选脚本 `scripts/prepare_pdf.py` 需要 Python 3.9+ 和 PyMuPDF 1.24.3+，按页保存文字与原图，不自带 OCR。`scripts/add_visual.py` 可把新的离线演示加入工作台。

交互设计参考 [Interactive Explainers](https://github.com/obahareth/skills-public/blob/main/interactive-explainers/SKILL.md)。方法已写进本项目，无需另行安装。
