// 每部分给唯一的 id（如 r2）。prompt 为复制回原对话的追问。
// 自定义可视化用 scripts/add_visual.py 按主题嵌入，或填 route 项的 visual: {html, observe, source, prompt, height}。
// 待讲的部分先填学习目标、出处和短引导。每次讨论后仅更新当前部分，详见 references/对话带学与按章生成.md。
// course-data.js 格式示例：放在 workbench.html（改名 index.html）旁边
// 讲义页图放在 pages/c{章}-{页}.jpg；没有页图就写 window.PAGE_MODE='pdf' 并把 PDF 放进 pdf/ 文件夹
window.COURSE = {
  title: "课程名 · 抢救式速通",
  subtitle: "概念太多、容易记混时，可以先分组对照。",
  sources: [
    { ch: 1, file: "1장_xxx.pdf", ko: "原文标题", zh: "中文标题", pages: 26 }
  ],
  map: {
    root: { ko: "原文总名", zh: "中文总名", plain: "这门课到底在研究什么，一句话。", pages: [[1, 5]] },
    groups: [
      { id: "g1", step: "①", ko: "原文组名", zh: "中文组名（用问题来命名更好，如「词怎么构成」）", color: "pink", ch: 1,
        // tree: "可选：组内的小树图，纯文本，可用 <em> 标注",
        nodes: [
          { id: "n1", ko: "原文术语", zh: "中文名", plain: "一句大白话", ex: "讲义里的例子", pg: [1, 9], key: true, hard: false, links: ["n2"] },
          { id: "n2", ko: "…", zh: "…", plain: "…", pg: [1, 10] }
        ] }
    ]
  },
  // 思维导图（新课必填）：每层不超过 4–5 个分支；叶子写 map 里知识点的 id
  mind: {
    root: { zh: "中文总名", ko: "原文总名", sub: "一句话说明" },
    branches: [
      { id: "b1", zh: "主枝", ko: "원문", side: "right", color: "pink", sub: "第 1 章", kids: [
        { id: "t1", zh: "小组", ko: "원문", sub: "第 1 章", main: 1, kids: ["n1", "n2"] } ] }
    ]
  },
  goals: [{question:"今晚要能回答的具体问题",focus:"n1",station:"r1",reason:"为什么这两个点一起学"}],
  route: [
    { id: "r1", title: "这部分叫什么", tag: "第 1 章 ★难点", why: "为什么排在这里",
      body: ["讲解第一段", "讲解第二段"], nodes: ["n1", "n2"], pages: [[1, 9], [1, 10]],
      // recall: {title:"按什么分组？",source:"第 1 章 · 第 9 页",groups:[{cue:"线索一",items:["甲","乙"]},{cue:"线索二",items:["丙"]}]},
      lab: "lens",          // 可选：这部分对应的难点演示（lens、pumsa 或 experiment）
      reorder: false,       // 可选：true = 这部分是从后面挪上来的
      check: { q: "自测题", a: "答案" } }
  ]
};
// 原话对照：每页 [页码, "页标题", [["原文", "中文"], …], "这一页的中文串讲（按段落，不逐句）"]
window.COMPARE = {
  1: [
    [9, "页标题", [["原文一句", "中文一句"]], "这一页在说什么、为什么重要。"]
  ]
};
// 有录音才填：老师原话，按页
// window.TALK = { 1: [ { p: 9, t: "12:30", raw: "语音识别原样", ko: "整理后的老师原话", zh: "翻译" },
//                     { p: 9, t: "41:22", flag: "fix", raw: "…", ko: "老师改口的原话", zh: "改成了什么" } ] };
// 连线旁的关联理由 / 「看跨章关联」打开哪个点 / 老师实际顺序（可选）
window.COURSE.linkWhy = { "n1|n2": "一句话说清它们为什么相关" };
// window.COURSE.heroNode = "n1";
// window.COURSE.teacherOrder = "从第 9 章开讲";
// 难点演示（可选）
window.LAB = {
  lens: { title: "一句话分层看", q: "同一句话，换个角度切法就不一样",
    pieces: ["A", "B", "C"],
    modes: [
      { name: "角度一", sub: "说明", chain: "第一层", groups: [{ idx: [0], zh: "标签", ko: "原文", color: "pink" }, { idx: [1, 2], zh: "标签", ko: "原文", color: "blue" }], note: "这一层看到什么" }
    ] },
  sort: { title: "分类尺子", q: "同一组东西，三把尺子量三次", sentence: "原句",
    words: ["甲", "乙"],
    rulers: [ { name: "标准一", sub: "说明", bins: [{ zh: "类一", ko: "원문" }, { zh: "类二", ko: "원문" }], of: [0, 1], note: "这把尺子怎么分" } ] }
};
