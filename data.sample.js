/*
 * 示例数据 —— 以下人名、日记、对话全部为虚构，仅用于演示页面功能。
 *
 * 使用方法：把本文件复制一份，改名为 data.js，放在 index.html 同目录即可。
 * 换成你自己的数据时，保持字段结构不变即可（字段说明见 README.md）。
 *
 * data.js 已被 .gitignore 忽略 —— 你的真实日记永远不会被误提交到仓库。
 */
window.MEMORY_DATA = {
  playlist: "示例歌单",
  aName: "小满", // 她
  bName: "阿澈", // 我
  keywords: [
    { word: "歌单", count: 4 },
    { word: "暴雨", count: 3 },
    { word: "晚安", count: 2 },
    { word: "上课", count: 2 },
    { word: "图书馆", count: 2 },
    { word: "奶茶", count: 2 },
    { word: "西瓜", count: 2 },
    { word: "早八", count: 2 },
    { word: "流星", count: 2 },
    { word: "诗集", count: 2 },
    { word: "加油", count: 1 },
    { word: "天台", count: 1 },
    { word: "见面", count: 1 },
    { word: "日落", count: 1 },
    { word: "汽水", count: 1 },
    { word: "考试", count: 1 },
    { word: "论文", count: 1 },
    { word: "儿童节", count: 1 },
    { word: "台风", count: 1 },
    { word: "头像", count: 1 }
  ],
  entries: [
    {
      id: "m000",
      date: "2025-05-20",
      aText: "今天建了这个歌单，想着以后有什么话，就写在歌曲评论里。第一首循环的是一首很老的情歌，妈妈以前总在厨房里哼。写在这里的话，就像塞进时间胶囊，等哪天一起翻出来看，应该会很好笑吧。晚安，明天也要好好上课。",
      bText: "",
      both: false,
      thread: [
        { user: "阿澈", side: "b", text: "占个楼 以后天天来检查作业", time: "5月20日 23:41" },
        { user: "小满", side: "a", text: "检查费一杯奶茶 谢谢", time: "5月20日 23:45" }
      ],
      importance: 3,
      keywords: ["歌单", "晚安", "上课"],
      fortune: {
        kind: "lucky",
        score: 5,
        yi: ["开歌单", "写日记", "早睡"],
        ji: ["熬夜"],
        note: "第一页，万事开头甜。",
        luckyWords: ["第一页", "晚安"],
        unluckyWords: []
      },
      special: "第一页"
    },
    {
      id: "m001",
      date: "2025-05-21",
      aText: "早八差点迟到，跑得像百米冲刺，最后三十秒滑进教室。下午在图书馆把论文的开题憋出来了，奖励自己一杯三分糖的奶茶。发现同桌也收藏了歌单里的同一首歌，世界真小。",
      bText: "",
      both: false,
      thread: [],
      importance: 1,
      keywords: ["早八", "图书馆", "奶茶"],
      fortune: {
        kind: "mostly-lucky",
        score: 2,
        yi: ["早八", "开题", "奶茶"],
        ji: ["赖床"],
        note: "赶得急，但都赶上了。",
        luckyWords: ["奶茶", "加油"],
        unluckyWords: ["迟到"]
      },
      special: ""
    },
    {
      id: "m002",
      date: "2025-05-22",
      aText: "",
      bText: "雨天，地铁上人挤人。耳机随机到这个歌单，突然想到可以开始写了。今天没什么大事：把落了两周的实验报告补完，楼下新开的面馆排队二十分钟，味道普通但免费加了卤蛋，加分。希望这个歌单能一直写下去。",
      both: false,
      thread: [
        { user: "小满", side: "a", text: "免费加卤蛋的店值得长期观察", time: "5月22日 22:15" },
        { user: "阿澈", side: "b", text: "已列入日常考察名单", time: "5月22日 22:20" }
      ],
      importance: 1,
      keywords: ["歌单"],
      fortune: {
        kind: "lucky",
        score: 4,
        yi: ["补报告", "吃面"],
        ji: ["拖延"],
        note: "卤蛋加持，平稳的一天。",
        luckyWords: ["卤蛋"],
        unluckyWords: []
      },
      special: ""
    },
    {
      id: "m003",
      date: "2025-05-24",
      aText: "今天去了老街的旧书店，淘到一本二十年前的诗集，扉页还有前主人写的一行字。突然觉得书比人长寿，字比说话诚实。",
      bText: "配她去了旧书店，我在隔壁唱片行站了四十分钟，最后买了一张没有封面故事的打口碟。回家路上暴雨，两个人一把伞，各自湿了一边肩膀。",
      both: true,
      thread: [],
      importance: 2,
      keywords: ["诗集", "暴雨"],
      fortune: {
        kind: "mixed",
        score: 0,
        yi: ["逛书店", "听歌"],
        ji: ["淋雨"],
        note: "一半诗，一半雨。",
        luckyWords: ["诗集"],
        unluckyWords: ["暴雨"]
      },
      special: ""
    },
    {
      id: "m004",
      date: "2025-05-26",
      aText: "第一次连麦一起听歌，从民谣听到 city pop，谁也不肯先说晚安。他说副歌响起的时候窗外正好有流星，我怀疑他瞎编的，但押韵，所以信了。",
      bText: "",
      both: false,
      thread: [
        { user: "阿澈", side: "b", text: "流星是真的 我还许愿了", time: "5月27日 00:12" },
        { user: "小满", side: "a", text: "许的什么", time: "5月27日 00:15" },
        { user: "阿澈", side: "b", text: "不告诉你 反正跟奶茶有关", time: "5月27日 00:16" }
      ],
      importance: 3,
      keywords: ["晚安", "流星", "副歌", "奶茶"],
      fortune: {
        kind: "lucky",
        score: 5,
        yi: ["连麦", "听歌"],
        ji: ["先说晚安"],
        note: "副歌和流星都在线。",
        luckyWords: ["流星", "副歌"],
        unluckyWords: []
      },
      special: "第一次连麦听歌"
    },
    {
      id: "m005",
      date: "2025-05-30",
      aText: "",
      bText: "加班到九点，回家路上买了半个西瓜，抱着挖着吃，像小时候。今天这个歌单满十天，纪念一下十天内毫无营养但很快乐的日常。",
      both: false,
      thread: [],
      importance: 1,
      keywords: ["歌单", "西瓜"],
      fortune: {
        kind: "mostly-lucky",
        score: 3,
        yi: ["吃西瓜", "早睡"],
        ji: ["加班"],
        note: "西瓜甜，日子平。",
        luckyWords: ["西瓜"],
        unluckyWords: ["加班"]
      },
      special: ""
    },
    {
      id: "m006",
      date: "2025-06-01",
      aText: "儿童节快乐！给自己买了泡泡机和橘子味的汽水，在楼下吹了一晚上泡泡，邻居小孩看我的眼神充满羡慕。",
      bText: "陪过儿童节。汽水是她喝的，泡泡是我吹的，我是儿童节限定劳动力。",
      both: true,
      thread: [
        { user: "小满", side: "a", text: "劳动最光荣", time: "6月1日 21:30" },
        { user: "阿澈", side: "b", text: "明天我要过生日儿童节二周年", time: "6月1日 21:32" },
        { user: "小满", side: "a", text: "你过的明明是青年节", time: "6月1日 21:33" },
        { user: "阿澈", side: "b", text: "驳回", time: "6月1日 21:34" }
      ],
      importance: 3,
      keywords: ["儿童节", "汽水"],
      fortune: {
        kind: "lucky",
        score: 5,
        yi: ["吹泡泡", "喝汽水"],
        ji: ["当大人"],
        note: "儿童节限定快乐。",
        luckyWords: ["泡泡", "汽水"],
        unluckyWords: []
      },
      special: "儿童节"
    },
    {
      id: "m007",
      date: "2025-06-07",
      aText: "考试周第一枪，复习计划完美，执行稀碎。在图书馆坐了十小时，有效学习约三小时，其余时间在观察对面同学的转笔技术。明天继续，加油。",
      bText: "",
      both: false,
      thread: [],
      importance: 1,
      keywords: ["图书馆", "考试", "加油"],
      fortune: {
        kind: "mostly-unlucky",
        score: -2,
        yi: ["复习", "转笔"],
        ji: ["刷手机"],
        note: "坐了十小时，学了三小时。",
        luckyWords: [],
        unluckyWords: ["考试"]
      },
      special: ""
    },
    {
      id: "m008",
      date: "2025-06-14",
      aText: "",
      bText: "电脑蓝屏，论文没保存。重启后自动恢复只救回一半，另一半靠回忆重写。深夜的便利店饭团是唯一的安慰。今日不宜，宜睡觉。",
      both: false,
      thread: [],
      importance: 1,
      keywords: ["论文"],
      fortune: {
        kind: "unlucky",
        score: -5,
        yi: ["睡觉", "吃饭团"],
        ji: ["写论文"],
        note: "蓝屏带走了一半论文。",
        luckyWords: [],
        unluckyWords: ["蓝屏", "论文"]
      },
      special: ""
    },
    {
      id: "m009",
      date: "2025-06-21",
      aText: "夏至，白天最长的一天。我们约好去看日出，结果闹钟都没响，醒来已经中午。改看日落，天台，西瓜，耳机分一半。日子很长，幸好都用来浪费在同一个人身上。",
      bText: "日出失败，日落成功。夏至这天把歌单里所有带太阳的歌都听了一遍，歌荒的可以抄作业。",
      both: true,
      thread: [
        { user: "阿澈", side: "b", text: "闹钟我设的 我先检讨", time: "6月21日 22:01" },
        { user: "小满", side: "a", text: "检讨通过 罚你背西瓜上天台", time: "6月21日 22:03" },
        { user: "阿澈", side: "b", text: "已完成 无怨言", time: "6月21日 22:05" },
        { user: "小满", side: "a", text: "流星预报说七月有流星雨", time: "6月21日 22:08" },
        { user: "阿澈", side: "b", text: "那就七月 天台见", time: "6月21日 22:09" },
        { user: "小满", side: "a", text: "说好了 都别睡懒觉", time: "6月21日 22:10" }
      ],
      importance: 4,
      keywords: ["歌单", "西瓜", "日落", "天台", "流星"],
      fortune: {
        kind: "lucky",
        score: 5,
        yi: ["看日落", "分耳机"],
        ji: ["睡懒觉"],
        note: "日出失败，日落封神。",
        luckyWords: ["日落", "夏至"],
        unluckyWords: ["闹钟"]
      },
      special: "夏至"
    },
    {
      id: "m010",
      date: "2025-07-02",
      aText: "暑假第一天，计划清单列了十件事，完成了一件：睡到自然醒。下午暴雨，在家把老诗集翻完了，二十年前的字迹，和今天的雨天意外地配。",
      bText: "",
      both: false,
      thread: [],
      importance: 1,
      keywords: ["诗集", "暴雨"],
      fortune: {
        kind: "mixed",
        score: 0,
        yi: ["睡到自然醒", "读诗"],
        ji: ["列计划"],
        note: "计划十件，完成一件。",
        luckyWords: ["自然醒"],
        unluckyWords: ["暴雨"]
      },
      special: ""
    },
    {
      id: "m011",
      date: "2025-07-12",
      aText: "见面啦！在高铁站举着手机当接站牌，一眼认出对方——毕竟头像用了三年。一起吃了饭，逛街，拍了大头贴，时间过得比歌单里的前奏还快。",
      bText: "本人比头像高，比打字速度慢。今天说的话比过去一个月都多。",
      both: true,
      thread: [
        { user: "小满", side: "a", text: "下次换我去你的城市", time: "7月12日 23:20" },
        { user: "阿澈", side: "b", text: "票我包了", time: "7月12日 23:25" }
      ],
      importance: 3,
      keywords: ["见面", "头像", "歌单"],
      fortune: {
        kind: "lucky",
        score: 6,
        yi: ["见面", "拍大头贴"],
        ji: ["看表"],
        note: "见面的日子，分数拉满。",
        luckyWords: ["见面", "高铁"],
        unluckyWords: []
      },
      special: "第一次见面"
    },
    {
      id: "m012",
      date: "2025-08-01",
      aText: "",
      bText: "台风天，窗户贴了米字，阳台的花全搬家进客厅。停电三小时，点了蜡烛把以前写的日记从头读了一遍，像听老歌串烧。",
      both: false,
      thread: [],
      importance: 1,
      keywords: ["台风"],
      fortune: {
        kind: "mostly-unlucky",
        score: -3,
        yi: ["读旧日记", "点蜡烛"],
        ji: ["晾衣服"],
        note: "台风天，停电但有烛光。",
        luckyWords: ["蜡烛"],
        unluckyWords: ["台风", "停电"]
      },
      special: ""
    },
    {
      id: "m013",
      date: "2025-08-08",
      aText: "歌单一百天啦！翻了翻从第一页到今天，原来我们聊过这么多废话，废话里全是日子。下一百天，继续。",
      bText: "一百天，八十多首歌，还有一堆没写进评论但都记得的事。下半年也要天天来报到。",
      both: true,
      thread: [
        { user: "小满", side: "a", text: "报到章已盖", time: "8月8日 22:40" },
        { user: "阿澈", side: "b", text: "下一百天的第一首你选", time: "8月8日 22:42" },
        { user: "小满", side: "a", text: "明天早八人已就位", time: "8月8日 22:45" }
      ],
      importance: 3,
      keywords: ["歌单", "早八"],
      fortune: {
        kind: "lucky",
        score: 5,
        yi: ["报到", "选歌"],
        ji: ["断更"],
        note: "一百天，继续循环。",
        luckyWords: ["一百天"],
        unluckyWords: []
      },
      special: "一百天"
    }
  ],
  stats: {
    totalDays: 14,
    bothDays: 5,
    replyDays: 7,
    herOnly: 5,
    meOnly: 4,
    luckyDays: 9,
    unluckyDays: 3,
    specialCount: 6,
    maxThread: 6,
    maxThreadDate: "2025-06-21"
  }
};
