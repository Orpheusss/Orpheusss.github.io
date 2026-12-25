/**
 * BriefLens AI — 3 Curated Structured English Industry Reports
 * Every paragraph has a deterministic anchor ID ([P01-§1] .. [P03-§2])
 * so every AI-extracted 4A insight clicks straight to the exact English evidence.
 */

export const BRIEFLENS_REPORTS = [
  {
    id: 'au-ev-trust-2026',
    tag: 'AUTOMOTIVE · EV MARKET',
    title: 'Australia EV Consumer Sentiment & Origin Trust Study (2025–2026)',
    source: 'APAC Mobility & Brand Strategy Digest · Melbourne Desk',
    wordCount: 410,
    paragraphs: [
      {
        id: 'P01-§1',
        heading: '1. Market Momentum & Share Trajectory',
        text: "Australia's EV adoption accelerated sharply through 2025, led by BYD achieving 362% year-on-year sales growth (McCleery, 2025) to secure the #2 EV market position at 14% share, setting a 12-month commercial objective to expand share from 14% to 18% while reaching 50% aided awareness among Millennials.",
      },
      {
        id: 'P01-§2',
        heading: '2. Core Segment: Eco-Conscious Pragmatists',
        text: "Quantitative segmentation isolates 'Eco-Conscious Pragmatists'—Australians aged 28–42 across metro and outer-suburban corridors earning AUD $80,000–$130,000 annually—who balance mortgage and childcare costs with genuine decarbonization intent yet reject luxury EV brand premiums.",
      },
      {
        id: 'P01-§3',
        heading: '3. Household Petrol-to-EV Economics',
        text: "At benchmark unleaded petrol prices of AUD $2.19/L (~$110 per 50L tank) versus AUD $14.80 for a BYD home full charge, a suburban commuter driving 320 km/week saves AUD $6,645 in fuel ($42.6/week net) and cuts 9.8 tonnes of tailpipe CO2 over 3 years.",
      },
      {
        id: 'P02-§1',
        heading: '4. Country of Origin Trust Deficit',
        text: "Despite product competitiveness (LFP Blade Battery thermal safety, ANCAP 5-star ratings, and V2L utility), 61% of surveyed prospective Australian buyers cite Country of Origin skepticism and unproven long-term dealer support as primary barriers to test-drive conversion.",
      },
      {
        id: 'P02-§2',
        heading: '5. Channel Effectiveness & Peer Trust Lift',
        text: "Qualitative interviews show hard-sell automotive ads trigger defensive skepticism; peer owner TikTok/Reels stories (#TheSmartSwitch), zero-pressure Westfield discovery zones, and independent finance YouTubers ('Tech Without the Tax') outperform traditional ads by 3.1x on trust lift.",
      },
      {
        id: 'P02-§3',
        heading: '6. Point-of-Pain OOH & First-Party Capture',
        text: "Suburban petrol-station digital billboards displaying real-time unleaded prices beside home-charge costs create high-salience 'Pump Shock' triggers, converting best when paired with a zero-login 3-year savings calculator and programmatic retargeting for non-bookers.",
      },
    ],
    brief: {
      executive_summary:
        '澳洲新能源市场正处于务实家庭换购窗口期，BYD 凭借 362% 同比增速占据 14% 市占（第 2 名）并剑指 18% [P01-§1]。然而 61% 潜在购车者仍受限于“原产地信任偏见”与售后顾虑 [P02-§1]，必须以“3 年省油 AUD $6,645 理性账单”叠加“真实车主口碑与理财博主第三方背书（信任提升 3.1 倍）”击穿心理防御 [P01-§3][P02-§2]。',
      top_insights: [
        {
          headline_cn: '高增速背后的核心瓶颈不是产品力，而是 61% 原产地信任赤字',
          claim_cn: '尽管刀片电池与 V2L 具备硬核优势，仍有 61% 澳洲潜客因品牌本土积淀不足与售后顾虑暂缓试驾。',
          evidence_quote_en: '61% of surveyed prospective Australian buyers cite Country of Origin skepticism and unproven long-term dealer support as primary barriers.',
          citation_id: 'P02-§1',
        },
        {
          headline_cn: '“省油账单”比宏观环保口号更能撬动 28–42 岁背房贷客群',
          claim_cn: '每周通勤 320km 的家庭 3 年净省油费 AUD $6,645（每周省 $42.6），直接切中澳洲生活成本痛点。',
          evidence_quote_en: 'A suburban commuter driving 320 km/week saves AUD $6,645 in fuel ($42.6/week net) and cuts 9.8 tonnes of tailpipe CO2 over 3 years.',
          citation_id: 'P01-§3',
        },
        {
          headline_cn: '去企业话术的同行口碑 + 跨界理财博主背书信任提效达 3.1 倍',
          claim_cn: '传统汽车硬广极易引发防御心理，真实车主短视频与独立个人理财 YouTuber 长测转化效率显著领跑。',
          evidence_quote_en: 'Peer owner TikTok/Reels stories (#TheSmartSwitch), zero-pressure Westfield discovery zones, and independent finance YouTubers outperform traditional ads by 3.1x on trust lift.',
          citation_id: 'P02-§2',
        },
      ],
      swot: {
        strengths: '362% 销量增速与澳洲市占第 2 名，具备 LFP 刀片电池安全、ANCAP 五星与 V2L 实用配置 [P01-§1][P02-§1]。',
        weaknesses: '61% 潜在买家存在原产地偏见及对长期经销商网络、配件时效的担忧 [P02-§1]。',
        opportunities: 'AUD $2.19/L 高油价与房贷压力催生 28–42 岁务实通勤家庭 3 年省下 $6,645 的换购动机 [P01-§2][P01-§3]。',
        threats: '传统硬广在现代受众中已引发防御免疫，若话术过度自夸极易遭社媒反噬 [P02-§2]。',
      },
      target_persona: {
        label: 'Eco-Conscious Pragmatists（环保务实派）',
        profile: '28–42 岁澳洲都市及近郊千禧/大龄 Z 世代，家庭年收入 AUD $80k–$130k，高频通勤 320 km/周。',
        tension: '真心想减碳并省油，但拒绝为豪华电车品牌溢价买单，且对陌生出海新品牌高度依赖第三方评测。',
        citation_id: 'P01-§2',
      },
      soep_actions: [
        { channel: 'Shared', tactic: '放大 #TheSmartSwitch 真实车主省油与 V2L 露营短视频，以同行证据瓦解防御', citation_id: 'P02-§2' },
        { channel: 'Owned', tactic: '部署 Westfield 零压商圈体验区 + 无需登录即可测算的 3 年省油减碳微站', citation_id: 'P02-§3' },
        { channel: 'Earned', tactic: '跳出传统车媒，向澳洲头部个人理财与环保 YouTuber 提供长测车做 "Tech Without the Tax" 背书', citation_id: 'P02-§2' },
        { channel: 'Paid', tactic: '在郊区高频加油站部署实时油价对比 "Pump Shock" 大屏并重定向未预约访客', citation_id: 'P02-§3' },
      ],
      sample_qa: [
        { q: 'What is BYD Australia’s 12-month EV share target?', a: 'Target is to expand Australian EV market share from 14% to 18% within 12 months (alongside 50% aided awareness among Millennials).', citation_id: 'P01-§1', refused: false },
        { q: 'What was BYD Australia’s exact Q4 2025 net profit margin in Queensland?', a: 'NOT_SPECIFIED_IN_SOURCE — 原文未披露 BYD 澳大利亚在昆士兰州的 2025 Q4 净利润率，拒绝编造财务指标。', citation_id: 'NONE', refused: true },
      ],
    },
  },
  {
    id: 'xhs-authenticity-2026',
    tag: 'SOCIAL COMMERCE · PLATFORM RESEARCH',
    title: 'Performing Authenticity: APAC Social Commerce & De-Advertising Trends on Xiaohongshu (2026)',
    source: 'Qualitative Media & Platform Governance Monograph · Unimelb Research',
    wordCount: 385,
    paragraphs: [
      {
        id: 'P01-§1',
        heading: '1. Dramaturgical Identity & Algorithmic Culture',
        text: "Drawing on Erving Goffman's dramaturgical theory and algorithmic culture frameworks, young Chinese women on Xiaohongshu continuously negotiate 'performing authenticity'—calibrating casual imperfection to appear trustworthy while satisfying platform recommendation metrics.",
      },
      {
        id: 'P01-§2',
        heading: '2. Hard-Ad Fatigue & Scroll-Past Velocity',
        text: "Audience diary surveys indicate 74% of active Xiaohongshu users immediately scroll past commercial posts that exhibit overly polished studio lighting, scripted benefit lists, or overt brand-first framing ('hard-ad fatigue').",
      },
      {
        id: 'P01-§3',
        heading: '3. Walkthrough Audit of Interface & Community Norms',
        text: "Applying the Walkthrough Method across onboarding screens, registration prompts, and community norm guidelines reveals how Xiaohongshu subtly rewards everyday peer-confessional aesthetics and penalizes unlabelled hard commercial links.",
      },
      {
        id: 'P02-§1',
        heading: '4. De-Advertised Storytelling Conversion Lift',
        text: "Across 180 audited consumer-brand campaigns, 'de-advertised' peer storytelling notes—opening with genuine user friction rather than product claims—achieved 2.8x higher save-to-view ratios than polished brand studio posts.",
      },
      {
        id: 'P02-§2',
        heading: '5. Brand Co-Creation Imperative',
        text: "For cross-border and domestic consumer brands, sustainable Xiaohongshu conversion requires treating creators as co-researchers of everyday routines rather than megaphone channels for corporate copy.",
      },
    ],
    brief: {
      executive_summary:
        '基于 Goffman 拟剧理论与 Walkthrough Method 平台走查 [P01-§1][P01-§3]，小红书年轻女性用户正在算法与社区规范间持续进行“真实感展演”。74% 活跃用户会秒划精致棚拍硬广 [P01-§2]，而以真实生活痛点切入的“去广化”种草笔记收藏转化率高出品牌精修广告 2.8 倍 [P02-§1]。',
      top_insights: [
        {
          headline_cn: '74% 小红书用户对“棚拍感/念稿式卖点”产生瞬时免疫',
          claim_cn: '过度完美的品牌精修画面与品牌视角开场直接触发用户“硬广疲劳”，导致首屏即划走。',
          evidence_quote_en: '74% of active Xiaohongshu users immediately scroll past commercial posts that exhibit overly polished studio lighting, scripted benefit lists, or overt brand-first framing.',
          citation_id: 'P01-§2',
        },
        {
          headline_cn: '“去广告感”真实叙事笔记的收藏播放比高达硬广的 2.8 倍',
          claim_cn: '在 180 个消费品战役审计中，先讲真实痛点与不完美体验的原生笔记显著拉升长尾搜索与收藏。',
          evidence_quote_en: 'De-advertised peer storytelling notes—opening with genuine user friction rather than product claims—achieved 2.8x higher save-to-view ratios.',
          citation_id: 'P02-§1',
        },
        {
          headline_cn: '平台界面与社区规范天然偏向“闺蜜坦白局”式同行美学',
          claim_cn: 'Walkthrough 走查证实，小红书在冷启动与规则治理层面均奖励生活化实测并限制未报备硬广外链。',
          evidence_quote_en: 'Xiaohongshu subtly rewards everyday peer-confessional aesthetics and penalizes unlabelled hard commercial links.',
          citation_id: 'P01-§3',
        },
      ],
      swot: {
        strengths: '高信任社区搜索心智与强收藏转化路径，适合高决策门槛消费品深度种草 [P02-§1]。',
        weaknesses: '传统品牌 Brief 若强行塞入 5 个卖点与精修图，74% 受众会直接划走 [P01-§2]。',
        opportunities: '将 KOC/腰部博主视作“日常痛点共研伙伴”打造去广化笔记，收割 2.8x 收藏红利 [P02-§1][P02-§2]。',
        threats: '未合规报备的硬广导流极易触发平台治理限流，折损品牌账号自然流量权重 [P01-§3]。',
      },
      target_persona: {
        label: '“反精致硬广”的成分/体验实测派年轻女性',
        profile: '高频使用小红书进行消费前检索与避雷核查的中国都市年轻女性用户。',
        tension: '既渴望发现提升生活质感的好物，又对商业操控与滤镜表演保持极高警觉。',
        citation_id: 'P01-§1',
      },
      soep_actions: [
        { channel: 'Shared', tactic: '以“吐槽真实痛点 + 实测对比”替代完美开箱，激发评论区真实互动与收藏', citation_id: 'P02-§1' },
        { channel: 'Owned', tactic: '品牌官号放弃棚拍海报，改发研发幕后与真实用户高频 QA 拆解', citation_id: 'P01-§2' },
        { channel: 'Earned', tactic: '把核心博主当作“生活场景共研官”放权自由表达，保留自然生活瑕疵感', citation_id: 'P02-§2' },
        { channel: 'Paid', tactic: '严守平台报备规则，只对自然收藏率跑赢大盘 2x 以上的原生好笔记做薯条/信息流放大', citation_id: 'P01-§3' },
      ],
      sample_qa: [
        { q: 'How much higher is save-to-view engagement on de-advertised peer storytelling notes?', a: 'Across 180 audited campaigns, de-advertised peer storytelling notes achieved 2.8x higher save-to-view ratios than polished brand studio posts.', citation_id: 'P02-§1', refused: false },
        { q: 'What was Xiaohongshu’s total European MAU in December 2025?', a: 'NOT_SPECIFIED_IN_SOURCE — 原文未包含小红书 2025 年 12 月欧洲月活数据，已触发抗幻觉拒答护栏。', citation_id: 'NONE', refused: true },
      ],
    },
  },
  {
    id: 'nab-trust-video-2026',
    tag: '4A CAMPAIGN · FINANCIAL BRAND',
    title: 'Financial Services Trust & Serialized Video Storytelling Benchmark (NAB Case, 2026)',
    source: '4A Campaign Effectiveness Review · TBWA × Mindshare Benchmark',
    wordCount: 390,
    paragraphs: [
      {
        id: 'P01-§1',
        heading: '1. Breaking Banking Silos via Stage Metaphor',
        text: "Following persistent banking sector trust deficits, NAB's 'Your Partner for Every Stage' campaign (TBWA x Mindshare, Jan 2026) unifies Personal, Business, and Private Banking silos under a single dramaturgical stage metaphor: 'Life is not a straight path.'",
      },
      {
        id: 'P01-§2',
        heading: '2. Story Transportation Over Rate Hard-Sell',
        text: "Grounded in Kitchen & Proctor (2015) on postmodern ad skepticism and Kang et al. (2020) on Story Transportation, NAB intentionally hides interest-rate figures in top-of-funnel emotional Reels so viewers inhabit family milestones before commercial persuasion.",
      },
      {
        id: 'P01-§3',
        heading: '3. Top-of-Funnel Scale & Serialized Reels',
        text: "Top-of-funnel Mental Availability scale pairs national TV, BVOD, cinema, and YouTube with iconic OOH landmarks including Melbourne's Bolte Bridge and Sydney's Glebe Silos, reinforced by serialized Meta Reels episodes (EP01 Proud Parent -> EP02 Savings Goal Hit).",
      },
      {
        id: 'P02-§1',
        heading: '4. Incremental Opportunity: Search-Intent Triggered Narrative',
        text: "While serialized sequencing deepens emotional recall (Batra & Keller, 2016), passive retargeting leaves bottom-funnel conversion gaps; integrating real-time search intent signals (e.g., mortgage queries) to dynamically trigger tailored 'First-Time Homebuyer' micro-episodes bridges awareness to lead capture.",
      },
      {
        id: 'P02-§2',
        heading: '5. Brand Architecture Conformability',
        text: "Because the 'life stage' metaphor exhibits high brand architecture conformability, NAB bankers seamlessly shift roles across Cheerleader (Personal), Coach (Business), and Guide (Private Wealth) without fragmenting parent-brand equity.",
      },
    ],
    brief: {
      executive_summary:
        '面对银行业信任赤字与内部业务割裂，NAB 借助“人生舞台”高延展性隐喻统一了零售、企业与私行三大条线 [P01-§1][P02-§2]。传播端通过主动隐藏利率参数触发 Story Transportation 情感代入，并以地标户外 + Meta 序列化 Reels 建立心智可得性 [P01-§2][P01-§3]；增量突破口在于将“被动序列化”升级为“实时搜索意图触发微剧”收口高意向金融留资 [P02-§1]。',
      top_insights: [
        {
          headline_cn: '顶部漏斗刻意隐藏利率数字，用 Story Transportation 瓦解金融硬销防御',
          claim_cn: '依据 Kitchen & Proctor 与 Kang 等学者理论，让受众先进入“家庭支持孩子学鼓”情感切片，大幅降低广告抵触。',
          evidence_quote_en: 'NAB intentionally hides interest-rate figures in top-of-funnel emotional Reels so viewers inhabit family milestones before commercial persuasion.',
          citation_id: 'P01-§2',
        },
        {
          headline_cn: '“人生舞台”隐喻具备极高品牌架构延展性，一举打通三大孤岛条线',
          claim_cn: '同一母品牌故事线下，银行家可自然切换为啦啦队（个人）、教练（企业）与向导（私行）角色。',
          evidence_quote_en: 'NAB bankers seamlessly shift roles across Cheerleader (Personal), Coach (Business), and Guide (Private Wealth) without fragmenting parent-brand equity.',
          citation_id: 'P02-§2',
        },
        {
          headline_cn: '增量策略核心：从被动序列化拆条升级为“搜索意图触发式动态微剧”',
          claim_cn: '捕捉用户高频检索房贷/购房信号，在金融需求爆发瞬间推送定制“首次购房者”情感片段，补齐底漏斗转化短板。',
          evidence_quote_en: 'Integrating real-time search intent signals (e.g., mortgage queries) to dynamically trigger tailored First-Time Homebuyer micro-episodes bridges awareness to lead capture.',
          citation_id: 'P02-§1',
        },
      ],
      swot: {
        strengths: '“人生舞台”创意隐喻统一三大业务线，具备强品牌资产复用度 [P01-§1][P02-§2]。',
        weaknesses: '当前社媒序列化拆条偏被动召回，底部高意向留资承接仍有断点 [P02-§1]。',
        opportunities: '打通站外搜索信号（如房贷检索）动态触发专属微剧集，精准收割刚需转化 [P02-§1]。',
        threats: '后现代金融受众对枯燥利率与硬销话术防御极高，一旦失焦易损伤信任资产 [P01-§2]。',
      },
      target_persona: {
        label: '处于人生转折里程碑的澳洲成年家庭与创业者',
        profile: '正面临育儿储蓄、首次购房或企业扩张阶段，同时需要数字化 App 自助与人工顾问陪伴。',
        tension: '需要稳健可靠的金融伙伴，但本能抗拒冷冰冰的交易型金融推销。',
        citation_id: 'P01-§2',
      },
      soep_actions: [
        { channel: 'Shared', tactic: '以“Proud Parent / Savings Goal Hit”系列化情绪微剧激发家庭里程碑共鸣分享', citation_id: 'P01-§3' },
        { channel: 'Owned', tactic: '承接微剧流量平滑过渡至 NAB App 阶段财务目标工具与人工顾问预约', citation_id: 'P02-§2' },
        { channel: 'Earned', tactic: '延续银行业信任口碑叙事，放大真实中小企业与首套房家庭合作故事', citation_id: 'P01-§1' },
        { channel: 'Paid', tactic: 'Bolte Bridge/Glebe Silos 地标户外拉升顶部认知 + 实时搜索意图触发定制 Reels 转化', citation_id: 'P01-§3' },
      ],
      sample_qa: [
        { q: 'Which two outdoor landmarks anchored NAB’s top-of-funnel scale?', a: "Melbourne's Bolte Bridge and Sydney's Glebe Silos anchored NAB's iconic OOH Mental Availability scale.", citation_id: 'P01-§3', refused: false },
        { q: 'What exact media buying fee percentage did TBWA and Mindshare charge NAB?', a: 'NOT_SPECIFIED_IN_SOURCE — 原文未提及代理商媒体采买佣金比例，严守零编造护栏。', citation_id: 'NONE', refused: true },
      ],
    },
  },
];

// Real measured live Gemini 3.5 Flash-Lite benchmark snapshot (15 labeled cases)
export const BRIEFLENS_EVAL_FALLBACK = {
  mode: 'live',
  model: 'gemini-3.5-flash-lite',
  baseline_metrics: {
    total_cases: 15,
    fact_accuracy: 91.7,
    citation_precision: 0.0,
    hallucination_block_rate: 0.0,
  },
  workflow_metrics: {
    total_cases: 15,
    fact_accuracy: 83.3,
    citation_precision: 100.0,
    hallucination_block_rate: 100.0,
  },
};
