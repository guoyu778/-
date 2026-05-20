/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Resource, User } from './types';

export const INITIAL_RESOURCES: Resource[] = [
  {
    id: 'res-aegis-ea',
    title: 'Aegis 智能多维自适应网格 EA',
    category: 'ea',
    platform: 'MT4/MT5',
    version: 'v4.2.1',
    description: '一款基于多周期均线偏离度与RSI超买超卖信号的智能网格对冲智能交易系统。带有移动止盈和严格的净值平仓风控机制，专为震荡市与微趋势开发。',
    detailMarkdown: `### 策略简介
Aegis (神盾) 智能自适应网格 EA 是一款采用多重技术指标（RSI, Bollinger Bands, EMA）进行入场过滤的高级量化策略。与常规马丁或固定网格不同，其采用**自适应波动率判定机制**，在市场剧烈单边波动时能自动延展加仓距离、甚至是暂停加仓。

### 核心亮点
- **波动率自适应**：根据ATR（真实波幅）实时调整加仓间隔，阻断早期单边行情导致的爆仓风险。
- **三重指标共振**：仅当H1周期EMA均线方向一致，且M15周期RSI达到极值或突破布林带上下轨时才开首单。
- **智能化风控**：支持最大滑点保护、全盘最大净值损额报警平仓，以及周五晚间自动锁仓或全平功能。
- **多平台支持**：同时适配 MT4 与 MT5 引擎，支持智能回测及参数复盘。

### 适合品种
- **最佳推荐**：EURUSD, AUDUSD, GBPUSD 
- **推荐周期**：M15 / M30
- **初始资金**：建议账户余额不低于 $2,000 (0.01 起步的手数比例) 

### 安装说明
1. 将 \`.ex4\` 或 \`.ex5\` 文件放入 MT4/MT5 终端的 \`MQL/Experts/\` 目录下。
2. 重启终端，将 EA 拖放到所需的货币对图表上。
3. 在常用设置中勾选「**允许实时交易 (Allow Live Trading) / 允许算法交易**」。
4. 根据您的资金规模调整输入参数中的 **Initial Lot Size**。`,
    releaseDate: '2026-04-12',
    downloads: 1420,
    fileSize: '345 KB',
    isFree: true,
    author: {
      id: 'auth-alex',
      name: 'Alex Quant',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
      level: '首席策略架构师',
      isPro: true
    },
    tags: ['网格策略', '马丁自适应', '多品种对冲', '风险管理'],
    parameters: [
      { name: 'InitialLot', type: 'double', defaultValue: '0.01', description: '初始建仓手数，建议每2000美金设0.01' },
      { name: 'GridDistance', type: 'int', defaultValue: '150', description: '基础网格距离 (Points)' },
      { name: 'MaxGridSteps', type: 'int', defaultValue: '9', description: '最大持仓网格阶数 (达到后不再自动加仓)' },
      { name: 'LotMultiplier', type: 'double', defaultValue: '1.5', description: '加仓手数乘数，推荐在 1.4 ~ 1.6 之间' },
      { name: 'TargetProfit', type: 'int', defaultValue: '120', description: '整体网格平均止盈点数' },
      { name: 'Equity_Drawdown_Percent', type: 'double', defaultValue: '30.0', description: '全网格最大净值回撤保护百分比（超额自动平仓）' },
      { name: 'EnableNewsFilter', type: 'bool', defaultValue: 'true', description: '是否在重大新闻期间停止开启新网格' }
    ],
    screenshots: [
      'bg-gradient-to-tr from-slate-900 via-indigo-950 to-indigo-900 border-indigo-700/50',
      'bg-gradient-to-br from-slate-950 via-teal-950 to-indigo-950 border-teal-800/40'
    ],
    rating: 4.8,
    ratingsCount: 88,
    comments: [
      {
        id: 'c1',
        userId: 'u-user01',
        userName: '风清扬交易者',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
        date: '2026-05-18 10:14',
        content: '回测了EURUSD近三年的数据，回撤控制在22%以内，收益很稳健。特别赞一下那个自适应ATR调距功能，在单边走势时确实避免了急促加仓！好评！',
        rating: 5,
        likes: 12,
        likedBy: []
      },
      {
        id: 'c2',
        userId: 'u-user02',
        userName: 'MT4新手航海',
        userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80',
        date: '2026-05-15 16:45',
        content: '刚接触外汇交易，这个EA上手非常容易。默认参数在欧美品种上跑了一个月，真仓盈利了8.2%，非常满意。请问作者大大：非农期间需要手动挂机吗？',
        rating: 4,
        likes: 5,
        likedBy: []
      }
    ]
  },
  {
    id: 'res-spectra-indicator',
    title: 'Spectra 多周期趋势能量共振指标',
    category: 'indicator',
    platform: 'MT4',
    version: 'v2.0.0',
    description: '一个在主图谱上集成趋势过滤与成交量共振的高级辅助诊断系统。通过对高低起伏波动率的多因子分解，在震荡末端快速预测趋势偏离和突破方向。',
    detailMarkdown: `### 指标概述
Spectra 趋势共振分形指标专为日内波段（Day Trading）设计。不仅对当前K线价格变动敏感，还自动对更高一级（Higher Time Frame, 如H4或D1）进行趋势背景采样。通过平滑加权算法，降低了常见技术指标如KD、MACD频繁变动的假信号。

### 核心功能
- **背景光环渲染 (Map Overlay)**：主图表背景色轻微随主趋势方向演变（绿色为偏多、红色为偏空），极大减少多空犹豫。
- **箭头发散买卖点**：采用无延迟过滤公式，计算突破布林通道与局部顶底的瞬时脉冲。
- **防虚假突破过滤**：剔除成交稀缺、流动性太弱时的无意义探针和假阳线。

### 信号说明
- **绿色向上箭头 (UP Arrow)**：多周期能量发生正演，多头突破，可开仓买入。
- **红色向下箭头 (DOWN Arrow)**：多周期能量呈负数暴跌，空头势强，宜做空或离场。

### 安装方法
1. 将 \`.mq4\` 或 \`.ex4\` 文件复制到 \`MQL4/Indicators/\` 文件夹下。
2. 重启 MT4 并添加进您的交易图表。
3. 自定义窗口中可随意修改 **Period_Background** 后台周期与报警方式（手机通知/邮件/弹窗）。`,
    releaseDate: '2026-05-02',
    downloads: 980,
    fileSize: '120 KB',
    isFree: true,
    author: {
      id: 'auth-mark',
      name: 'Mark Trader',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80',
      level: '资深程序化分析师',
      isPro: false
    },
    tags: ['主图指标', '趋势跟随', '多周期分析', '无延迟过滤'],
    parameters: [
      { name: 'ScanPeriods', type: 'string', defaultValue: 'H1;H4;D1', description: '用于多周期采样与过滤的关联周期列表' },
      { name: 'MA_Mode', type: 'int', defaultValue: '2', description: '平滑计算均线类型 (0=SMA, 1=EMA, 2=SMMA, 3=LWMA)' },
      { name: 'Sensitivity', type: 'double', defaultValue: '1.618', description: '分形突破灵敏度，参数越大，过滤噪音越严厉' },
      { name: 'EnablePopAlerts', type: 'bool', defaultValue: 'true', description: '当出现趋势反转箭头时是否进行桌面弹窗提示' }
    ],
    screenshots: [
      'bg-gradient-to-tr from-slate-905 via-emerald-950 to-cyan-950 border-emerald-800/40'
    ],
    rating: 4.6,
    ratingsCount: 42,
    comments: [
      {
        id: 'c3',
        userId: 'u-user03',
        userName: '量化猫咪',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
        date: '2026-05-12 21:05',
        content: '画线很干净，不像有些指标满屏幕都是垃圾信号。配合自己的均线阻力位使用，抓拐点的胜率非常高！强力推荐配合H1背景食用！',
        rating: 5,
        likes: 18,
        likedBy: []
      }
    ]
  },
  {
    id: 'res-scalpel-script',
    title: '一键动态多空精准仓位风险规划脚本',
    category: 'script',
    platform: 'MT4/MT5',
    version: 'v1.5.0',
    description: '外汇交易员的辅助利器。鼠标在图表放置SL止损位置后，脚本可根据设定的固定风险比（如净值或余额的1%）秒级计算手数自动下单，完美执行严格的风控管理。',
    detailMarkdown: `### 脚本开发初衷
在外汇现货交易的高波动环境下（尤其是黄金XAUUSD、镑美GBPUSD以及遭遇突发数据时），**手忙脚乱地用计算器计算开仓手数然后再下单往往会痛失良机且容易输错数字**。

这款一键开仓快捷脚本，能够在**100毫秒内**，读取您在图表上设定的潜在止损水平线，结合自定义的资产净值百分比（例如仅愿意承担总资金的 2% 风险），自动逆向推导应开仓的手数并伴随止赢一键挂单发送到券商服务器。

### 使用流程
1. **拖放运行**：将此脚本配置快捷键（例如 \`Ctrl+B\` 买入，\`Ctrl+S\` 卖出）。
2. **移动目标横线**：拖拽图表上出现的黄线（止损）到您预想的位置。
3. **确认下单**：点击键盘图表附带的 Confirm 面板，脚本将极速计算最合理的手数（比如 0.23 手而非笼统拍脑袋定的手数），并完美打入止损价，精准把风险控制到分毫不差！

### 高级设置
- 默认支持「按余额比例」或「按账户总净值比」计算。
- 支持限价单悬停放置（Limit order）或现价单（Market order）。`,
    releaseDate: '2026-05-10',
    downloads: 2150,
    fileSize: '55 KB',
    isFree: false,
    price: 30, // Needs 30 system credits
    author: {
      id: 'auth-procalc',
      name: '极速交易员-Jack',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80',
      level: '全职短线超短交易员',
      isPro: true
    },
    tags: ['风险管理', '一键下单', '手数自动计算', '黄金原油神器'],
    parameters: [
      { name: 'RiskPercentage', type: 'double', defaultValue: '1.5', description: '单笔订单所能承受的风险比例 (占账户净值的百分比%)' },
      { name: 'DefaultTakeProfit_Ratio', type: 'double', defaultValue: '2.0', description: '默认盈亏比 （如1.5倍或2倍止损点数止盈）' },
      { name: 'Slippage', type: 'int', defaultValue: '30', description: '可接受的最大下单滑点 (Points)' },
      { name: 'PlaySoundNotification', type: 'bool', defaultValue: 'true', description: '开仓计算/执行下单完毕后是否发出标志提示音' }
    ],
    screenshots: [
      'bg-gradient-to-tr from-slate-900 via-rose-950 to-neutral-900 border-rose-900/40'
    ],
    rating: 4.9,
    ratingsCount: 124,
    comments: [
      {
        id: 'c4',
        userId: 'u-user04',
        userName: 'GoldenScalper',
        userAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&h=100&q=80',
        date: '2026-05-19 19:30',
        content: '玩美黄（黄金）一触即发的日内高频太爽了，以前在仓位计算器上打字算手数，耽搁十秒点位早飞了。这回拖一下止损线直接敲空格，秒成！这个30积分买的值！',
        rating: 5,
        likes: 24,
        likedBy: []
      },
      {
        id: 'c5',
        userId: 'u-user05',
        userName: '汇市弄潮儿',
        userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80',
        date: '2026-05-14 02:11',
        content: '风控管理终于可以规范执行了！赞。之前亏大钱都是因为没注意算手数，一上头就下1手结果止损过宽。有了这个脚本，不管多少滑点每次绝对亏损都不超1.5%。绝对的稳固防御。',
        rating: 5,
        likes: 9,
        likedBy: []
      }
    ]
  },
  {
    id: 'res-zen-template',
    title: '极简主义「禅风玄色」纯净看盘画线模板',
    category: 'template',
    platform: 'MT4/MT5',
    version: 'v3.1',
    description: '专为画线党、谐波交易与经典裸K玩家（Price Action）量身匹配的黑色超高对比度柔和眼部保护排版模板。去除繁杂网格，留存完美负空间。',
    detailMarkdown: `### 模板设计美学
长时间盯盘对交易员的视网膜具有极强的疲惫伤害。大多数 MT4 自带的黑底荧光绿或者大红大绿对比极不协调。

「禅风玄色」模板由深资体验设计师兼十年股指汇市交易员亲自校准。其底层采用**RGB 24/28/36的主体暖墨绿色调**，让眼睛在长达20小时的周循环市中免于强光刺激，能够更专注于波段的分型阻力结构。

### 视觉参数
- **K线设计**：上涨阳线使用哑色调的**翡翠翠绿**，下跌阴线为低饱和的**淡磨砂暗紫红**。
- **划线工具优化**：默认黄金分割（FiB）带有更宽的醒目轴标，通道填充透明浅灰，保证看盘心情宁静致远。
- **字体样式**：自动调优成优雅的扁平数据渲染。

### 使用办法
1. 下载并在您的 MT4/MT5 平台根目录下找到 \`templates/\` 文件夹。
2. 将该 \`.tpl\` 后缀文件拖拽放入。
3. 在任意图表右键 -> 「**模板 (Templates)**」 -> 点击「禅风玄色」进行应用。`,
    releaseDate: '2026-03-20',
    downloads: 650,
    fileSize: '15 KB',
    isFree: true,
    author: {
      id: 'auth-purek',
      name: '裸K行者 - 志国',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80',
      level: 'PA 裸K忠实交易大师',
      isPro: false
    },
    tags: ['禅风设计', '裸K交易', '护眼极简', '画线模板'],
    parameters: [],
    screenshots: [
      'bg-gradient-to-tr from-[#12181b] via-[#1a2327] to-[#1e2a2f] border-slate-705'
    ],
    rating: 4.5,
    ratingsCount: 20,
    comments: [
      {
        id: 'c6',
        userId: 'u-user06',
        userName: '天外仙鹤',
        userAvatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=100&h=100&q=80',
        date: '2026-04-01 12:44',
        content: '配色真的太舒服了，之前一直用白底图看，眼睛经常流眼泪，换这个之后明显缓解太多，画起趋势线来也思路清晰，非常感谢作者！',
        rating: 5,
        likes: 7,
        likedBy: []
      }
    ]
  },
  {
    id: 'res-sentinel-ea',
    title: 'Sentinel 护航神哨重大新闻挂避险系统',
    category: 'ea',
    platform: 'MT4/MT5',
    version: 'v1.8.8',
    description: '一个能够自动爬取并接入华尔街日历、美联储决议、非农发布等重要财经大事，前置时间自动清退订单或缩窄止损的风控防护型半自动辅助EA。',
    detailMarkdown: `### 重大新闻：趋势交易者的噩梦
凡是有过真仓实战经验的交易员都知道，美联储利率决议（FOMC）或者美国非农（NFP）公布的十数秒内，**极大的买卖价差与滑点暴增**会瞬间刺穿任何精准的EA止损，甚至引发跳空严重损耗。

**Sentinel 护航系统** 专为此风投困境开发。

### 核心运作机制
1. **日历抓取同步**：EA启动后，底层建立高并发安全通道与全球权威经济指标API高频连接，获取所有带有「3星/高评高冲击力」的财经数据。
2. **锁止风控防守**：在事件公布前 **N分钟**（通常设为5-15分钟），Sentinel 将执行策略：
   - 自动在当前全部仓位拉上**盈利锁仓保本**。
   - 或者是选择性的主动**一键市价全平**本品种订单。
   - 临时停用图表上悬挂的其他投机网格EA。
3. **警报冷却期**：突发信息落地 **X分钟**后，图表秩序趋于和缓、点差收窄，Sentinel 才会解除限制，恢复其他EA的正常工作权限。

### 参数个性包
- 安全模式：可灵活在「关闭一切持仓」和「调紧止损点位」之间任意切换。
- 精确选择：支持仅对受到数据关联的特定直盘货币对（美直系列）挂停用，交叉货币对保持不变。`,
    releaseDate: '2026-05-15',
    downloads: 1100,
    fileSize: '410 KB',
    isFree: false,
    price: 50,
    author: {
      id: 'auth-alex',
      name: 'Alex Quant',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
      level: '首席策略架构师',
      isPro: true
    },
    tags: ['财经日历', '非农防护', '避雷卫士', '安全退避'],
    parameters: [
      { name: 'MinutesBefore_News', type: 'int', defaultValue: '10', description: '高星级新闻公布前提前停止交易并平/锁仓的最早分钟数' },
      { name: 'MinutesAfter_News', type: 'int', defaultValue: '15', description: '非农或利率决议公布后延迟重启交易与加温挂机分钟数' },
      { name: 'ClosePendingOrders', type: 'bool', defaultValue: 'true', description: '防守启动时，是否撤销或隐藏一切挂单 (Limit/Stop Orders)' },
      { name: 'ApplyTo_All_Pairs', type: 'bool', defaultValue: 'false', description: '配置为 true 则只要有高能新闻发布，即便它只利空非美也一同停工' }
    ],
    screenshots: [
      'bg-gradient-to-tr from-slate-900 via-yellow-950/40 to-slate-950 border-yellow-705'
    ],
    rating: 4.7,
    ratingsCount: 15,
    comments: [
      {
        id: 'c7',
        userId: 'u-user03',
        userName: '量化猫咪',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
        date: '2026-05-18 11:20',
        content: '之前爆仓大都因为非农单边无反弹拉升，导致双向加仓马丁爆仓。上周我试用了一下这新闻卫士，非农前10分钟自动把网格锁多，真是保命救苦救难的神仙工具！',
        rating: 5,
        likes: 15,
        likedBy: []
      }
    ]
  }
];

export const INITIAL_USER: User = {
  id: 'u-guest',
  username: 'shenggao',
  nickname: '盛大操盘手',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
  email: 'shenggao668@gmail.com',
  points: 150, // 150 start credits for downloading paid objects
  isVip: true,
  joinedAt: '2026-05-10'
};
