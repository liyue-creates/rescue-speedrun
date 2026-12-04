// 玩具示例：《摄影入门》3 章 14 个知识点。内容是虚构的，只为展示数据怎么填、页面怎么动。
window.COURSE = {
  title: "摄影入门 · 抢救式速通",
  subtitle: "3 份讲义 · 示例数据 · 一张图看全，再按好懂的顺序走一遍",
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
          { id: "ap", ko: "Aperture", zh: "光圈", plain: "镜头开口的大小。开口大，进光多，背景虚。", ex: "f/1.8 拍人像，背景糊成一片", pg: [1, 2], key: true, links: ["tri", "hl", "sp"] },
          { id: "sh", ko: "Shutter", zh: "快门", plain: "光进来的时间长短。时间短能拍清运动，时间长会糊。", ex: "1/1000 秒能定住飞鸟", pg: [1, 3], key: true, links: ["tri", "gh"] },
          { id: "iso", ko: "ISO", zh: "感光度", plain: "把信号放大多少。放得越大越亮，也越多噪点。", ex: "夜里 ISO 3200，画面发沙", pg: [1, 4], links: ["tri"] },
          { id: "ev", ko: "Exposure compensation", zh: "曝光补偿", plain: "相机觉得对，但你觉得不对时，手动让它亮一点或暗一点。", ex: "逆光人脸发黑，+1 档", pg: [1, 5], hard: true, links: ["bl"] },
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
          { id: "hl", ko: "Hard vs soft light", zh: "硬光 / 软光", plain: "光源小而直接是硬光，影子清晰；光源大而散是软光，影子柔。", ex: "正午太阳是硬光，阴天是软光", pg: [3, 5], links: ["ap"] }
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
    "ev|bl": "逆光时脸会黑，要靠曝光补偿提亮",
    "ap|sp": "光圈开大背景虚，等于给主体「留白」",
    "sh|gh": "黄金时刻光弱，快门容易慢，要小心手抖"
  },
  heroNode: "bl",
  route: [
    { id: "r1", title: "照片为什么亮或暗", tag: "第 1 章 ★", why: "后面所有的取舍，都从「进了多少光」开始。",
      body: ["相机只做一件事：收光。收多少，由三个旋钮决定：光圈管开口，快门管时间，ISO 管放大。", "三个旋钮互相换，所以不用死记，只要记住「一个变，另外要跟着变」。"],
      nodes: ["ap", "sh", "iso", "tri"], pages: [[1, 2], [1, 6]], check: { q: "光圈开大一档，要保持亮度，快门怎么变？", a: "快一档。" } },
    { id: "r2", title: "光从哪来", tag: "第 3 章 ★难点", why: "逆光是最容易拍坏、也最值得学的，所以挪到第二站，先于构图。", reorder: true,
      body: ["同样的人，光从背后来脸会黑，从侧面来立体。先分清光的方向，再谈补光。"],
      nodes: ["fl", "sd", "bl", "ev"], pages: [[3, 4], [1, 5]], lab: "lens", check: { q: "逆光人脸发黑，最直接的办法？", a: "曝光补偿加一档左右。" } },
    { id: "r3", title: "画面怎么摆", tag: "第 2 章", why: "亮度和光都对了，最后才摆位置。",
      body: ["主体别放正中，放在三分线上；周围留空，视线更集中。"],
      nodes: ["th", "sp", "ld", "fr"], pages: [[2, 2], [2, 3]], check: { q: "三分法里主体放哪？", a: "线上或交叉点。" } }
  ]
};
window.COMPARE = {
  1: [
    [2, "光圈", [["Aperture controls the opening.", "光圈控制镜头开口。"], ["A larger opening lets in more light.", "开口越大，进光越多。"]], "这一页讲光圈：开口大，进光多，背景也会更虚。"],
    [5, "曝光补偿", [["Dial in +1 when the subject is too dark.", "主体太暗，就加 1 档。"]], "相机自己判断不一定对，曝光补偿是你让它亮一点或暗一点的手动开关。"]
  ],
  3: [
    [4, "逆光", [["Backlight creates outlines.", "逆光勾出轮廓。"], ["Faces may turn dark.", "脸可能变黑。"]], "逆光好看但危险：轮廓漂亮，脸却容易黑，要补偿。"]
  ]
};
window.TALK = {
  3: [
    { p: 4, t: "05:12", raw: "그 역광 찍을 때 얼굴 어두워지죠", ko: "拍逆光的时候，脸会变黑对吧。", zh: "拍逆光，脸会变黑。" },
    { p: 4, t: "07:40", flag: "fix", raw: "보정 마이너스", ko: "我刚才说错了，逆光要加，不是减。", zh: "老师当堂改口：逆光要加曝光补偿，不是减。" },
    { p: 4, t: "12:03", flag: "exam", raw: "이거 시험 나와요", ko: "这个考试会考，逆光的处理方法要记住。", zh: "老师提醒：这是考点。" }
  ]
};
window.LAB = {
  lens: { title: "一句话三层看", q: "同一句话，换个角度，切法就不一样",
    pieces: ["傍晚", "逆光", "拍", "人像", "要", "加", "一档", "曝光"],
    modes: [
      { name: "光怎么来", sub: "光线 · 第 3 章", chain: "光从哪来",
        groups: [{ idx: [0], zh: "时间", ko: "Time", color: "yellow" }, { idx: [1], zh: "光的方向", ko: "Backlight", color: "pink" }, { idx: [2, 3, 4, 5, 6, 7], zh: "其他", ko: "Other", color: "blue" }],
        note: "先看光：<b>傍晚</b> + <b>逆光</b>。轮廓会很好看，但脸会黑。" },
      { name: "拍什么", sub: "构图 · 第 2 章", chain: "主体是什么",
        groups: [{ idx: [3], zh: "主体", ko: "Subject", color: "pink" }, { idx: [0, 1, 2, 4, 5, 6, 7], zh: "背景与动作", ko: "Rest", color: "blue" }],
        note: "再看主体：<b>人像</b>。主体确定了，才知道该给谁补光。" },
      { name: "相机怎么调", sub: "曝光 · 第 1 章", chain: "相机怎么调",
        groups: [{ idx: [5, 6, 7], zh: "曝光补偿 +1", ko: "EV +1", color: "yellow" }, { idx: [0, 1, 2, 3, 4], zh: "场景", ko: "Scene", color: "blue" }],
        note: "最后看操作：<b>加一档曝光</b>，把被光压黑的脸提亮。" }
    ] }
};
