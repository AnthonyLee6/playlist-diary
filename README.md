# 我们的歌单日记 · Playlist Diary

把两个人写下的日子，做成一张可以点开的回忆星图。

日记可以写在网易云歌单的评论区里，也可以是两本 Markdown 文件——本项目
把这些文字整理成一张按月分布的星图：每一天是一颗星，点开就能读那天的
日记和底下的对话。纯前端、纯静态，数据就是一份 JS 文件，离线双击即用，
Markdown 日记还可以在页面里直接导入。

## 功能

- 回忆星图：按月分列的日子星图，星星大小代表当天的重要程度，颜色区分
  「两人都写 / 只有一个人写 / 有人回复」
- 阅读抽屉：点开任意一天，读日记、看底下的对话气泡，← → 键翻页，Esc 关闭
- 回忆词云：出现天数最多的词，点词即可筛出含它的日子
- 筛选器：两人都写 / 有人回复 / 精选时刻 / 偏幸运 / 有点背
- 每日黄历：每条日记附带一条「宜 / 忌」小黄历和幸运词
- 随机回忆：「今天想起…」按钮随机打开一天
- 导入 Markdown：两本 md 日记在封面直接拖入，自动合并成星图，词云自动统计
- 导出 data.js：一键把当前数据下载为 data.js，方便保存或二次加工
- 单文件友好：把 style.css / data.js / app.js 内联进 index.html 就是一个
  可以直接发出去的 HTML

## 快速开始

```bash
git clone https://github.com/<你的用户名>/playlist-diary.git
cd playlist-diary
# Windows
copy data.sample.js data.js
# macOS / Linux
cp data.sample.js data.js
```

然后双击 `index.html`（或拖进浏览器）即可。`data.sample.js` 里的内容全部
为虚构，只是用来演示页面长什么样。

在线部署：推到 GitHub 后，Settings → Pages → 选择分支根目录，几分钟后就
能通过 `https://<你的用户名>.github.io/playlist-diary/` 访问。

## 导入 Markdown 日记

没有 data.js 也能玩：打开页面，在封面用「她的 md / 我的 md」选入两本日记
（选一本也行），点「用 md 生成星图」即可。两本会按日期自动合并，
「两人都写」的日子自动识别，词云按「含该词的天数」自动统计。

md 格式要求很简单——**日期单独成行**（行首可以带 `#`），下面写正文：

```md
# 我们的小日记          ← 可选，文档标题会显示在页眉

## 2025.5.20
今天开始在这里写日记……

## 2025-05-21
另一种日期写法也认……
```

支持的日期写法：`2025.5.20`、`2025-05-20`、`2025/5/20`、`2025年5月20日`。
只有日期没有正文的占位行会自动跳过；正文里的日期行不会被误切。

导入后点页眉的「导出 data.js」就能把结果下载成 data.js，下次打开页面
直接生效。对话回复、黄历、精选时刻这些进阶字段目前只支持在 data.js 里
手工维护（格式见下一节）。

## 换成你自己的数据

所有内容都来自一份 `data.js`，它定义了 `window.MEMORY_DATA`：

```js
window.MEMORY_DATA = {
  playlist: "歌单名",          // 显示在页眉和封面
  aName: "她",                 // 另一位作者的名字
  bName: "我",                 // 你自己的名字
  keywords: [                  // 词云：word = 词，count = 出现该词的天数
    { word: "歌单", count: 4 }
  ],
  entries: [                   // 日记条目，按日期升序
    {
      id: "m000",              // 唯一 id
      date: "2025-05-20",      // 日期 YYYY-MM-DD
      aText: "她写的日记…",     // 留空字符串表示当天没写
      bText: "我写的日记…",
      both: false,             // 两人当天都写了吗（影响星星位置和颜色）
      thread: [                // 当天评论区的对话
        { user: "昵称", side: "b", text: "回复内容", time: "5月20日 23:41" }
      ],
      importance: 3,           // 1–6，星星大小
      keywords: ["歌单"],      // 当天日记里出现的词
      fortune: {               // 当日黄历（可以整个留空不给）
        kind: "lucky",         // lucky | mostly-lucky | mixed | mostly-unlucky | unlucky
        score: 5,
        yi: ["写日记"], ji: ["熬夜"],
        note: "一句话点评",
        luckyWords: ["晚安"], unluckyWords: []
      },
      special: "第一页"        // 精选时刻标签，留空字符串表示普通日子
    }
  ],
  stats: {                     // 底部统计条
    totalDays: 14, bothDays: 5, replyDays: 7,
    herOnly: 5, meOnly: 4,
    luckyDays: 9, unluckyDays: 3, specialCount: 6,
    maxThread: 6, maxThreadDate: "2025-06-21"
  }
};
```

数据来源可以是任何地方：网易云评论区、微信聊天记录、手写日记……只要整理
成上面的结构就行。

## 隐私设计

日记是写给两个人的，不是写给全网的。所以这个仓库做了几件事：

- `data.js`（你的真实数据）被 `.gitignore` 忽略，仓库里只有一份虚构的
  `data.sample.js`，正常使用中永远不会把真实日记提交上去
- 页面上不硬编码任何歌单名、昵称——它们全部来自数据文件
- 如果你想公开分享成品页面，记得先检查 `data.js` 里有没有不想公开的内容

## 目录结构

```
playlist-diary/
├── index.html        页面结构
├── style.css         暖纸色主题样式
├── app.js            星图渲染 / 词云 / 筛选 / 阅读抽屉
├── data.sample.js    示例数据（虚构），复制改名 data.js 后生效
├── .gitignore        忽略 data.js 等真实数据
└── README.md
```

## License

[MIT](LICENSE)
