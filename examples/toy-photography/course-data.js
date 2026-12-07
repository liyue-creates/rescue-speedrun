// 玩具示例：《摄影入门》3 章 14 个知识点。内容是虚构的，只为展示数据怎么填、页面怎么动。
window.COURSE = {
  demo:true,
  title: "摄影入门 · 抢救式速通",
  subtitle: "概念多、记不住？可以先分组对照。",
  sources: [
    { ch: 1, file: "1_曝光.pdf", ko: "Exposure", zh: "曝光", pages: 6 },
    { ch: 2, file: "2_构图.pdf", ko: "Composition", zh: "构图", pages: 4 },
    { ch: 3, file: "3_光线.pdf", ko: "Light", zh: "光线", pages: 5 }
  ],
  map: {
    root: { ko: "Photography Basics", zh: "摄影入门", plain: "怎么把眼前的东西拍得亮度对、重点清楚、光线好看。", pages: [[1, 1]] },
    groups: [
      { id: "g1", step: "①", ko: "Exposure", zh: "照片为什么亮或暗", color: "pink", ch: 1,
        nodes: [
          { id: "ap", ko: "Aperture", zh: "光圈", plain: "镜头开口的大小。开口大，进光多，背景虚。", ex: "f/1.8 拍人像，背景糊成一片", pg: [1, 2], key: true, links: ["tri", "sp"] },
          { id: "sh", ko: "Shutter", zh: "快门", plain: "光进来的时间长短。时间短能拍清运动，时间长会糊。", ex: "1/1000 秒能定住飞鸟", pg: [1, 3], key: true, links: ["tri", "gh"] },
          { id: "iso", ko: "ISO", zh: "感光度", plain: "把信号放大多少。放得越大越亮，也越多噪点。", ex: "夜里 ISO 3200，画面发沙", pg: [1, 4], links: ["tri"] },
          { id: "ev", ko: "Exposure compensation", zh: "曝光补偿", plain: "在自动曝光下，让相机把整张照片拍得比测光建议更亮或更暗。", ex: "想看清暗处的人脸，可试正补偿，同时看背景是否丢失细节。", pg: [1, 5], hard: true, links: ["bl"] },
          { id: "tri", ko: "Exposure triangle", zh: "曝光三角", plain: "光圈、快门、ISO 三个互相换：一个变，另外要跟着变才能保持亮度。", ex: "光圈开大一档，快门就可以快一档", pg: [1, 6], key: true, hard: true, links: ["ap", "sh", "iso"] }
        ] },
      { id: "g2", step: "②", ko: "Composition", zh: "画面怎么摆", color: "blue", ch: 2,
        nodes: [
          { id: "th", ko: "Rule of thirds", zh: "三分法", plain: "把画面分成九格，把主体放在线上或交叉点，而不是正中间。", ex: "地平线放在下三分之一线", pg: [2, 2], key: true, links: ["sp"] },
          { id: "ld", ko: "Leading lines", zh: "引导线", plain: "用路、栏杆这类线条把视线引向主体。", ex: "铁轨通向远处的人", pg: [2, 3], links: ["th"] },
          { id: "sp", ko: "Negative space", zh: "留白", plain: "主体周围留空，让主体更突出。", ex: "一个人站在大片天空下", pg: [2, 3], links: ["ap", "th"] },
          { id: "fr", ko: "Frame within frame", zh: "框中框", plain: "用门、窗当边框，把主体框起来。", ex: "透过拱门拍庭院", pg: [2, 4] }
        ] },
      { id: "g3", step: "③", ko: "Light", zh: "光从哪来", color: "yellow", ch: 3,
        nodes: [
          { id: "fl", ko: "Front light", zh: "顺光", plain: "光从背后照到主体正面。好拍，但平。", ex: "晴天，太阳在你背后", pg: [3, 2] },
          { id: "sd", ko: "Side light", zh: "侧光", plain: "光从侧面来，一半亮一半暗，立体感强。", ex: "窗边的人像", pg: [3, 3] },
          { id: "bl", ko: "Backlight", zh: "逆光", plain: "光从主体背后来。轮廓好看，但脸容易黑。", ex: "夕阳下的剪影", pg: [3, 4], key: true, hard: true, links: ["ev", "gh"] },
          { id: "gh", ko: "Golden hour", zh: "黄金时刻", plain: "日出后、日落前一小时，光低、暖、软。", ex: "傍晚的暖色侧逆光", pg: [3, 5], key: true, links: ["sh", "bl"] },
          { id: "hl", ko: "Hard vs soft light", zh: "硬光 / 软光", plain: "光源小而直接是硬光，影子清晰；光源大而散是软光，影子柔。", ex: "正午太阳是硬光，阴天是软光", pg: [3, 5] }
        ] }
    ]
  },
  mind: {
    root: { zh: "摄影入门", ko: "Photography Basics", sub: "三件事：亮度、画面、光" },
    branches: [
      { id: "b1", zh: "亮度", ko: "Exposure", side: "right", color: "pink", sub: "第 1 章", kids: [
        { id: "t1", zh: "三个旋钮", ko: "The three", sub: "第 1 章", main: 1, kids: ["ap", "sh", "iso"] },
        { id: "t2", zh: "怎么调", ko: "Adjust", sub: "第 1 章", main: 1, kids: ["tri", "ev"] } ] },
      { id: "b2", zh: "画面", ko: "Composition", side: "left", color: "blue", sub: "第 2 章", kids: [
        { id: "t3", zh: "摆放", ko: "Place", sub: "第 2 章", main: 1, kids: ["th", "sp"] },
        { id: "t4", zh: "引导", ko: "Guide", sub: "第 2 章", main: 1, kids: ["ld", "fr"] } ] },
      { id: "b3", zh: "光线", ko: "Light", side: "right", color: "yellow", sub: "第 3 章", kids: [
        { id: "t5", zh: "方向", ko: "Direction", sub: "第 3 章", main: 1, kids: ["fl", "sd", "bl"] },
        { id: "t6", zh: "质感", ko: "Quality", sub: "第 3 章", main: 1, kids: ["gh", "hl"] } ] }
    ]
  },
  linkWhy: {
   "ap|tri":"光圈控制进光口大小", "sh|tri":"快门控制进光时间", "iso|tri":"ISO 改变信号放大程度",
   "ld|th":"线条能把视线引向三分线上的主体", "sp|th":"摆好主体后，留白减少干扰", "bl|gh":"傍晚可以利用低角度阳光拍逆光",

    "ev|bl": "逆光下若脸偏暗，正补偿能提亮脸，也会让背景更亮",
    "ap|sp": "虚化减弱背景细节，留白减少周围干扰",
    "sh|gh": "黄金时刻光弱，快门容易慢，要小心手抖"
  },
  heroNode: "bl",
  goals: [
   {question:"快门慢一档，进光量怎么变？",focus:"sh",station:"r1",reason:"快门决定进光时间。先固定光圈和光线，才看得出快门本身的影响。"},
   {question:"逆光时脸太暗，怎么调？",focus:"bl",station:"r2",reason:"第 3 章解释脸为什么暗，再用第 1 章的曝光补偿试着提亮。"},
   {question:"怎么让人先看到主体？",focus:"th",station:"r3",reason:"三分法帮你摆放主体，引导线把视线带过去。"}
  ],
  route: [
    { id: "r1", title: "照片为什么亮或暗", tag: "第 1 章 ★", why: "后面所有的取舍，都从「进了多少光」开始。",
      body: ["相机只做一件事：收光。收多少，由三个旋钮决定：光圈管开口，快门管时间，ISO 管放大。", "三个旋钮互相换，所以不用死记，只要记住「一个变，另外要跟着变」。"],
      nodes: ["ap", "sh", "iso", "tri"], lab:"experiment", pages: [[1, 2], [1, 6]], check: { q: "光圈开大一档，要保持亮度，快门怎么变？", a: "快一档。" } },
    { id: "r2", title: "逆光拍人，为什么脸这么暗？", tag: "第 3 章 ★难点", why: "刚学了整张照片的亮暗，现在看同一张照片里，脸和天空的亮度差。", reorder: true,
      body: ["光从人背后照过来，脸这一面受光少。如果相机测光时把大片亮天空也算进去，自动曝光拍出来的脸就可能偏暗。"],
      nodes: ["fl", "sd", "bl", "ev", "gh", "hl"], pages: [[3, 4], [1, 5]], check: { q: "如果想拍剪影，还要提亮脸吗？", a: "不用。剪影要保留暗轮廓，这时优先看天空的细节。" } },
    { id: "r3", title: "画面怎么摆",
      recall:{title:"四种构图方法，各自帮你做什么？",source:"第 2 章 · 第 2–4 页",groups:[
        {cue:"主体摆在哪儿",items:["三分法"]},
        {cue:"把视线带过去",items:["引导线"]},
        {cue:"让周围空出来",items:["留白"]},
        {cue:"用门窗框住主体",items:["框中框"]}
      ]}, tag: "第 2 章", why: "亮度和光都对了，最后才摆位置。",
      body: ["主体别放正中，放在三分线上；周围留空，视线更集中。"],
      nodes: ["th", "sp", "ld", "fr"], pages: [[2, 2], [2, 3]], check: { q: "三分法里主体放哪？", a: "线上或交叉点。" } }
  ]
};
window.COMPARE = {
  1: [
    [2, "光圈", [["Aperture controls the opening.", "光圈控制镜头开口。"], ["A larger opening lets in more light.", "开口越大，进光越多。"]], "这一页讲光圈：开口大，进光多，背景也会更虚。"],
    [5, "曝光补偿", [["Dial in +1 when the subject is too dark.", "示例中主体太暗，试加 1 档。"]], "这里的 +1 是试拍值。看脸和背景的细节，再决定补偿量。"]
  ],
  2: [
    [2, "三分法", [["Place the subject near an intersection.", "试着把主体放在三分线的交点附近。"]], "看主体移动以后，画面另一侧留出了什么。"],
    [3, "留白", [["Leave space around the subject.", "在主体周围留出空白。"]], "留白能减少周围的干扰，把注意力引向主体。"]
  ],
  3: [
    [4, "逆光", [["Backlight creates outlines.", "逆光勾出轮廓。"], ["Faces may turn dark.", "脸可能变黑。"]], "先决定要保留暗轮廓，还是看清脸。"]
  ]
};
window.TALK = {
  3: [
    { p: 4, t: "05:12", raw: "그 역광 찍을 때 얼굴 어두워지죠", ko: "拍逆光的时候，脸会变黑对吧。", zh: "拍逆光，脸会变黑。" },
    { p: 4, t: "07:40", flag: "fix", raw: "보정 마이너스", ko: "我刚才说错了，这次为了看清脸要加，不是减。", zh: "老师当堂改口：这次为了看清脸要加曝光补偿，不是减。" },
    { p: 4, t: "12:03", flag: "exam", raw: "이거 시험 나와요", ko: "这个考试会考，逆光的处理方法要记住。", zh: "老师提醒：这是考点。" }
  ]
};
window.LAB = {
  lens: { title: "一句话三层看", q: "同一句话，换个角度，切法就不一样",
    pieces: ["傍晚", "逆光", "拍", "人像", "试", "加", "一档", "曝光"],
    modes: [
      { name: "光怎么来", sub: "光线 · 第 3 章", chain: "光从哪来",
        groups: [{ idx: [0], zh: "时间", ko: "Time", color: "yellow" }, { idx: [1], zh: "光的方向", ko: "Backlight", color: "pink" }, { idx: [2, 3, 4, 5, 6, 7], zh: "其他", ko: "Other", color: "blue" }],
        note: "先看光：<b>傍晚</b> + <b>逆光</b>。轮廓会很好看，但脸可能偏暗。" },
      { name: "拍什么", sub: "构图 · 第 2 章", chain: "主体是什么",
        groups: [{ idx: [3], zh: "主体", ko: "Subject", color: "pink" }, { idx: [0, 1, 2, 4, 5, 6, 7], zh: "背景与动作", ko: "Rest", color: "blue" }],
        note: "再看主体：<b>人像</b>。主体确定了，才知道该给谁补光。" },
      { name: "相机怎么调", sub: "曝光 · 第 1 章", chain: "相机怎么调",
        groups: [{ idx: [5, 6, 7], zh: "曝光补偿 +1", ko: "EV +1", color: "yellow" }, { idx: [0, 1, 2, 3, 4], zh: "场景", ko: "Scene", color: "blue" }],
        note: "最后看操作：<b>加一档曝光</b>，比较脸和背景的变化，再决定是否保留这一档。" }
    ] }
};

window.LAB.experiment={
 title:"快门对照实验", question:"快门慢一档，进光量怎么变？",
 fixed:"固定光圈和场景光线，只改变快门时间。拖动滑块，再保留一次结果作比较。",
 source:"第 1 章 · 第 3、6 页　理想模型示意，进光量与曝光时间成正比，不代表照片显示亮度。",
 unit:"倍（相对 1/250 秒）",initial:2,
 states:[1000,500,250,125].map(d=>({label:"1/"+d+" 秒",value:250/d,note:"曝光时间为 1/"+d+" 秒。快门打开的时间翻倍，进入的光量也翻倍。"}))
};

// rescue-speedrun: station visuals v1
window.STATION_VISUALS = {
  "r2": {
    "html": "\u003cmeta charset=\"utf-8\">\u003cstyle>body{margin:12px;font:15px/1.5 system-ui;color:#213252}button{padding:6px 10px;background:white;border:1px solid #8fa3ca;border-radius:18px;color:inherit;cursor:pointer}button[aria-pressed=true]{background:#3157d5;color:white}section{display:flex;justify-content:center;gap:6px}svg{display:block;width:100%;height:133px;margin:8px auto}p{margin:3px auto;max-width:440px}\u003c/style>\n\u003csection>\u003cbutton>−1 档\u003c/button>\u003cbutton>原曝光\u003c/button>\u003cbutton>+1 档\u003c/button>\u003c/section>\n\u003csvg viewBox=\"0 0 260 132\" role=\"img\" aria-label=\"同一张逆光人像，观察脸部和云的细节\">\u003crect width=\"260\" height=\"132\" rx=\"12\" id=\"sky\"/>\u003cpath fill=\"white\" d=\"M152 39q-3-16 14-16q14-29 33-2q25-8 26 18Z\"/>\u003cpath fill=\"#253650\" d=\"M29 132q4-42 45-42t46 42\"/>\u003cellipse cx=\"74\" cy=\"61\" rx=\"36\" ry=\"44\" fill=\"#293349\"/>\u003cellipse id=\"face\" cx=\"74\" cy=\"68\" rx=\"29\" ry=\"32\"/>\u003cpath stroke=\"#362c32\" stroke-width=\"4\" stroke-linecap=\"round\" d=\"M61 62h2m21 0h2M67 82q7 5 14 0\" fill=\"none\"/>\u003c/svg>\n\u003cp aria-live=\"polite\">\u003c/p>\u003cscript>\nconst buttons=[...document.querySelectorAll('button')];\nbuttons.forEach((b,i)=>b.onclick=()=>{\nbuttons.forEach(x=>x.setAttribute('aria-pressed',x===b));\ndocument.querySelector('#sky').style.fill=['#5981a1','#b1dfff','#fff'][i];\ndocument.querySelector('#face').style.fill=['#342e36','#70534b','#f6c29c'][i];\ndocument.querySelector('p').textContent=['脸接近剪影，云的轮廓还很清楚。','天空有层次，但脸暗。试试加一档，留意右边的云。','脸亮了，天空也变亮了。云和天空都接近白色，轮廓消失了。'][i]});\nbuttons[1].click()\u003c/script>\n",
    "observe": "切换曝光补偿，同时看人脸和云。",
    "source": "摄影示例 · 第 3 章逆光 × 第 1 章曝光补偿。亮度为定性示意，实际补偿量随场景而变。",
    "prompt": "第 2 部分我试了加一档。为什么人脸亮了，云也看不清了？如果两处细节都想留住呢？",
    "height": 286
  }
};
