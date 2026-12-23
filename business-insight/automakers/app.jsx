const FINANCIALS = [
  {company:"大众汽车集团",region:"海外母公司",period:"2026 9M",revenue:"€233.38bn",growth:"-2.2%",profit:"税后亏损 €2.72bn",margin:"-1.17%*",profitGrowth:"由盈转亏",cash:"汽车业务净现金流 €4.39bn",view:"前三季度收入小幅下降并转为税后亏损；中国市场、关税与重组费用仍是主要压力。",url:"https://www.volkswagen-group.com/en/press-releases/volkswagen-group-nine-month-results-underline-urgent-need-for-action-20799",fresh:"2026-10-29"},
  {company:"特斯拉",region:"海外母公司",period:"2026 Q3",revenue:"$28.05bn",growth:"持平",profit:"归母净利 $0.79bn",margin:"经营利润率 2.6%",profitGrowth:"-42.7%",cash:"经营现金流 $6.26bn",view:"交付创阶段高位、毛利率环比改善，但AI、机器人与新产能投入令经营利润同比下降。",url:"https://ir.tesla.com/press-release/tesla-releases-third-quarter-2026-financial-results",fresh:"2026-10-21"},
  {company:"比亚迪",region:"中国集团",period:"2026 9M",revenue:"¥566.30bn",growth:"+0.01%",profit:"归母净利 ¥22.34bn",margin:"3.95%*",profitGrowth:"-4.24%",cash:"经营现金流 ¥54.47bn",view:"前三季度收入基本持平、归母利润小幅下降；经营现金流同比增长33.4%，三季度利润同比恢复增长。",url:"https://static.cninfo.com.cn/finalpage/2026-10-30/1225641442.PDF",fresh:"2026-10-29"},
  {company:"上汽集团",region:"中国集团",period:"2026 9M",revenue:"¥449.62bn",growth:"-2.52%",profit:"归母净利 ¥5.64bn",margin:"1.25%*",profitGrowth:"-30.4%",cash:"经营现金流 ¥56.30bn",view:"前三季度收入与归母利润下降，但经营现金流同比增长76.3%；自主品牌仍是结构改善重点。",url:"https://www.saicmotor.com/chinese/tzzgx/jbqk/cwsj/index.shtml",fresh:"2026-10-30"},
  {company:"蔚来",region:"中国新势力",period:"2026 Q3",revenue:"¥33.95bn",growth:"+55.8%",profit:"归母净亏损 ¥0.23bn",margin:"毛利率 17.2%",profitGrowth:"亏损收窄93.8%",cash:"经营现金流为正（金额未列）",view:"交付与产品组合推动收入和毛利增长；调整后经营利润与净利润为正，GAAP归母亏损大幅收窄。",url:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1201/2026120102891_c.pdf",fresh:"2026-12-01"},
  {company:"理想汽车",region:"中国新势力",period:"2026 Q3",revenue:"¥28.83bn",growth:"+5.4%",profit:"净亏损 ¥0.31bn",margin:"毛利率 16.7%",profitGrowth:"亏损收窄50.4%",cash:"经营现金流 ¥3.23bn",view:"收入恢复同比增长，毛利率较二季度回升5.7个百分点，净亏损显著收窄且经营现金流转强。",url:"https://ir.lixiang.com/news-releases/news-release-details/li-auto-inc-announces-unaudited-third-quarter-2026-financial",fresh:"2026-11-25"},
  {company:"小鹏汽车",region:"中国新势力",period:"2026 Q3",revenue:"¥24.28bn",growth:"+19.1%",profit:"归母净亏损 ¥0.87bn",margin:"毛利率 18.9%",profitGrowth:"亏损扩大127.9%",cash:"季度现金流未披露",view:"收入同比增长、亏损环比收窄35.1%；毛利率环比下降1.8个百分点，现金头寸继续增加。",url:"https://ir.xiaopeng.com/news-releases/news-release-details/xpeng-reports-third-quarter-2026-unaudited-financial-results",fresh:"2026-11-16"},
  {company:"宝马集团",region:"海外母公司",period:"2026 9M",revenue:"€92.72bn",growth:"-7.3%",profit:"税前利润 €6.13bn",margin:"税前利润率 6.6%",profitGrowth:"-23.9%",cash:"汽车业务自由现金流 €0.72bn",view:"欧洲与美国增长未能抵消中国销量下滑；前三季度汽车业务自由现金流同比下降73.1%。",url:"https://www.bmwgroup.com/content/dam/grpw/websites/bmwgroup_com/ir/downloads/en/2026/q3/BMW-Group-Q3-26-Financial-Key-Information.pdf",fresh:"2026-11-04"},
  {company:"梅赛德斯-奔驰集团",region:"海外母公司",period:"2026 Q3",revenue:"€30.70bn",growth:"-4.4%",profit:"净利润 €1.52bn",margin:"净利率 5.0%*",profitGrowth:"+27.7%",cash:"工业业务自由现金流 €0.17bn",view:"报告EBIT受较低调整项推动增长，但调整后EBIT同比下降15%；中国市场与库存仍是主要压力。",url:"https://group.mercedes-benz.com/q3-2026/en/",fresh:"2026-10-28"},
  {company:"小米集团",region:"中国新势力",period:"2026 Q3",revenue:"¥107.24bn",growth:"-5.2%",profit:"调整后净利 ¥4.88bn",margin:"集团毛利率 20.2%",profitGrowth:"-56.8%",cash:"经营现金流 -¥23.03bn",view:"新能源车、AI及创新业务收入238.8亿元；集团经营现金流受库存增加影响转为净流出，集团指标不等同于汽车业务指标。",url:"https://ir.mi.com/static-files/e0d8d0c0-ee3e-40b3-9c2c-b31833e2abc9",fresh:"2026-11-24"}
];

const MORE_FINANCIALS = [
  {company:"吉利汽车",region:"中国集团",period:"2026 Q3",revenue:"¥98.96bn",growth:"+10.3%",profit:"归母净利 ¥4.84bn",margin:"4.89%*",profitGrowth:"+27.5%",cash:"季度现金流未披露",view:"季度收入创同期新高，归母利润增长；前三季度核心利润增速更快，但汇兑净亏损压低法定利润。",url:"https://www.geelyauto.com.hk/announcements-and-notices/",fresh:"2026-10-29"},
  {company:"广汽集团",region:"中国集团",period:"2026 9M",revenue:"¥74.55bn",growth:"+12.48%",profit:"归母亏损 ¥6.99bn",margin:"-9.37%*",profitGrowth:"亏损扩大62.0%",cash:"经营现金流 -¥9.46bn",view:"自主业务收入增长，但合资盈利与投资收益持续承压，前三季度亏损进一步扩大。",url:"https://www.gacgroup.com/cn/invest/notice?type=1",fresh:"2026-10-30"},
  {company:"长安汽车",region:"中国集团",period:"2026 9M",revenue:"¥101.88bn",growth:"-11.35%",profit:"归母净利 ¥0.06bn",margin:"0.06%*",profitGrowth:"-98.06%",cash:"经营现金流 -¥11.38bn",view:"前三季度收入下降，归母利润接近盈亏平衡；经营现金流仍为净流出。",url:"https://static.cninfo.com.cn/finalpage/2026-10-31/1225649664.PDF",fresh:"2026-10-30"},
  {company:"长城汽车",region:"中国集团",period:"2026 9M",revenue:"¥159.87bn",growth:"+4.09%",profit:"归母净利 ¥3.83bn",margin:"2.39%*",profitGrowth:"-55.69%",cash:"经营现金流 ¥6.22bn",view:"海外销量支撑收入增长，但国内竞争、汇率及补贴收益节奏拖累利润；备货与加快付款压低现金流。",url:"https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12684799&stockid=601633",fresh:"2026-10-30"},
  {company:"岚图汽车",region:"中国新势力",period:"2026 H1",revenue:"¥18.16bn",growth:"+42.4%",profit:"净亏损 ¥0.39bn",margin:"毛利率 17.7%",profitGrowth:"由盈转亏",cash:"经营现金流 ¥0.21bn",view:"交付增长带动收入扩张；原材料价格和费用投入令毛利率下降并转为净亏损。",url:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0827/2026082700155.pdf",fresh:"2026-08-27"},
  {company:"北汽蓝谷",region:"中国集团",period:"2026 9M",revenue:"¥18.36bn",growth:"+19.33%",profit:"归母亏损 ¥2.86bn",margin:"-15.58%*",profitGrowth:"减亏16.5%",cash:"经营现金流 -¥6.77bn",view:"前三季度收入增长且亏损同比收窄，但经营现金流净流出扩大。",url:"https://static.cninfo.com.cn/finalpage/2026-10-31/1225648992.PDF",fresh:"2026-10-30"},
  {company:"赛力斯",region:"中国集团",period:"2026 9M",revenue:"¥85.57bn",growth:"-22.58%",profit:"归母亏损 ¥0.30bn",margin:"-0.35%*",profitGrowth:"由盈转亏",cash:"经营现金流 -¥14.51bn",view:"车型换代与销量回落拖累收入并转亏，经营现金流仍大幅净流出。",url:"https://static.cninfo.com.cn/finalpage/2026-10-31/1225649690.PDF",fresh:"2026-10-30"},
  {company:"零跑汽车",region:"中国新势力",period:"2026 Q3",revenue:"¥31.70bn",growth:"+63.0%",profit:"归母净利 ¥0.04bn",margin:"毛利率 10.9%",profitGrowth:"-73.3%",cash:"经营现金流 ¥1.62bn",view:"交付增长推动收入创高，但原材料、车型结构及海运成本令毛利率下降，归母利润同比和环比均显著回落。",url:"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1120/2026112000927_c.pdf",fresh:"2026-11-20"},
  {company:"江淮汽车",region:"中国集团",period:"2026 9M",revenue:"¥34.37bn",growth:"+11.33%",profit:"归母亏损 ¥1.14bn",margin:"-3.32%*",profitGrowth:"亏损扩大",cash:"经营现金流 -¥4.88bn",view:"前三季度收入增长，但归母亏损扩大，经营现金流仍为净流出。",url:"https://static.cninfo.com.cn/finalpage/2026-10-31/1225648639.PDF",fresh:"2026-10-30"},
  {company:"中国一汽",region:"中国非上市集团",period:"最新公开信息",revenue:"未独立披露",growth:"—",profit:"未独立披露",margin:"—",profitGrowth:"—",cash:"未独立披露",view:"集团未上市且不独立发布季度财务报表；不以一汽解放等子公司数据替代。",url:"https://www.faw.com/fawcn/373694/373706/index.html",fresh:"持续监控"},
  {company:"奇瑞汽车",region:"中国集团",period:"2026 9M",revenue:"¥241.23bn",growth:"+12.3%",profit:"归母净利 ¥13.96bn",margin:"5.79%*",profitGrowth:"-2.8%",cash:"前三季度未披露",view:"销量与出口带动前三季度收入增长，但归母利润同比小幅下降。",url:"https://www.cninfo.com.cn/new/disclosure/stock?orgId=9900015447&stockCode=09973",fresh:"2026-10-31"},
  {company:"通用汽车",region:"海外母公司",period:"2026 Q3",revenue:"$50.02bn",growth:"+2.9%",profit:"归母净利 $3.34bn",margin:"净利率 6.7%",profitGrowth:"+151.3%",cash:"汽车业务经营现金流 $8.05bn",view:"北美盈利与现金流改善，但中国合资权益收益同比下降；全年调整后自由现金流指引上调。",url:"https://investor.gm.com/news-releases/news-release-details/gm-releases-2026-third-quarter-results-and-updates-full-year",fresh:"2026-10-20"},
  {company:"福特汽车",region:"海外母公司",period:"2026 Q3",revenue:"$49.53bn",growth:"-2.0%",profit:"归母净利 $2.05bn",margin:"净利率 4.1%",profitGrowth:"-16.3%",cash:"经营现金流 $5.43bn",view:"季度恢复盈利且自由现金流改善；收入略降，公司上调全年调整后EBIT指引下限。",url:"https://www.sec.gov/Archives/edgar/data/37996/000003799626000190/exhibit99tooctober282026.htm",fresh:"2026-10-28"},
  {company:"丰田汽车",region:"海外母公司",period:"FY2027 H1",revenue:"¥26.96tn",growth:"+9.5%",profit:"归母净利 ¥2.24tn",margin:"8.29%*",profitGrowth:"+26.1%",cash:"经营现金流 ¥1.60tn",view:"上半财年销量与收入增长，归母利润同比提升；中国业务仍需结合区域披露观察。",url:"https://global.toyota/pages/global_toyota/ir/financial-results/2027_2q_summary_en.pdf",fresh:"2026-11-05"},
  {company:"本田汽车",region:"海外母公司",period:"FY2027 H1",revenue:"¥12.04tn",growth:"+13.2%",profit:"归母净利 ¥0.52tn",margin:"4.29%*",profitGrowth:"+65.7%",cash:"经营现金流 ¥0.63tn",view:"摩托车及北美混动车需求支撑增长；汽车业务在中国承压，电动车相关损失仍影响盈利。",url:"https://global.honda/en/investors/library/filings/auto_20261109569009/pdfFile.pdf",fresh:"2026-11-10"},
  {company:"日产汽车",region:"海外母公司",period:"FY2026 H1",revenue:"¥6.07tn",growth:"+8.8%",profit:"归母亏损 ¥39.7bn",margin:"-0.65%*",profitGrowth:"减亏82.1%",cash:"经营现金流 ¥0.16tn",view:"收入和经营利润改善、归母亏损显著收窄；汽车业务自由现金流仍为负，中国销量继续承压。",url:"https://www.nissan-global.com/EN/IR/FINANCIAL_RESULTS/ASSETS/DATA/2026/20262nd_financialresult_559_e.pdf",fresh:"2026-11-11"},
  {company:"Stellantis",region:"海外母公司",period:"2026 Q2",revenue:"€43.48bn",growth:"+13.1%",profit:"净利润 €0.29bn",margin:"调整后经营利润率 1.8%",profitGrowth:"扭亏",cash:"工业自由现金流 €1.00bn",view:"北美带动收入与经营表现改善，工业自由现金流恢复为正。",url:"https://www.media.stellantis.com/uk-en/corporate/press/stellantis-reports-q2-2026-financial-results",fresh:"2026-07-30"},
  {company:"现代汽车集团",region:"海外母公司",period:"2026 Q3",revenue:"₩45.11tn",growth:"-3.4%",profit:"净利润 ₩1.93tn",margin:"经营利润率 5.9%",profitGrowth:"-24.2%",cash:"季度未披露",view:"产能约束令全球批发量下降11.3%，但汇率、成本优化和混动车型结构推动经营利润增长5.5%。",url:"https://www.hyundai.com/worldwide/en/newsroom/detail/0000001298",fresh:"2026-10-29"},
  {company:"雷诺集团",region:"海外母公司",period:"2026 H1",revenue:"€30.3bn",growth:"+9.5%",profit:"归母净利 €0.71bn",margin:"经营利润率 5.2%",profitGrowth:"扭亏",cash:"汽车业务自由现金流 €0.65bn",view:"收入增长且现金流稳健，集团确认全年利润率和自由现金流目标。",url:"https://media.renaultgroup.com/renault-group-delivers-robust-performance-confirms-its-2026-fy-guidance-and-rapidly-implements-futuready/?lang=eng",fresh:"2026-07-29"}
];

const ALL_FINANCIALS = [...FINANCIALS, ...MORE_FINANCIALS];
const FRONT_ORDER = ["理想汽车","蔚来","小米集团"];
const SORTED_FINANCIALS = [...ALL_FINANCIALS].sort((a,b)=>{
  const ap=FRONT_ORDER.indexOf(a.company), bp=FRONT_ORDER.indexOf(b.company);
  if(ap>=0 || bp>=0) return (ap>=0?ap:999)-(bp>=0?bp:999);
  const ac=a.region.startsWith("中国"), bc=b.region.startsWith("中国");
  return ac===bc?0:ac?-1:1;
});
const CASH_RESERVES = {
  "理想汽车":"现金头寸 ¥88.2bn",
  "蔚来":"现金及现金等价物、受限现金、短期投资和长期定期存款 ¥63.0bn",
  "小米集团":"现金储备 ¥196.9bn",
  "小鹏汽车":"现金头寸 ¥45.41bn",
  "比亚迪":"货币资金 ¥58.74bn",
  "上汽集团":"货币资金 ¥144.27bn",
  "长安汽车":"货币资金 ¥39.65bn",
  "广汽集团":"货币资金 ¥48.82bn",
  "长城汽车":"货币资金 ¥30.64bn",
  "零跑汽车":"现金及现金等价物、受限现金、金融资产和定期存款 ¥39.14bn",
  "江淮汽车":"货币资金 ¥11.98bn",
  "北汽蓝谷":"货币资金 ¥6.73bn",
  "赛力斯":"货币资金 ¥51.93bn",
  "岚图汽车":"现金及现金等价物 ¥6.48bn",
  "奇瑞汽车":"现金及现金等价物 ¥80.59bn",
  "大众汽车集团":"汽车业务净流动性 €32.98bn",
  "特斯拉":"现金、现金等价物及短期投资 $45.45bn",
  "宝马集团":"汽车业务净金融资产 €42.65bn",
  "吉利汽车":"银行结余及现金 ¥59.36bn",
  "梅赛德斯-奔驰集团":"工业业务净流动性 €31.0bn",
  "丰田汽车":"现金及现金等价物 ¥9.48tn",
  "本田汽车":"现金及现金等价物 ¥5.50tn",
  "日产汽车":"现金及现金等价物 ¥2.35tn",
  "通用汽车":"汽车业务现金、现金等价物及有价债券 $23.10bn",
  "福特汽车":"总流动性 超$43bn",
  "Stellantis":"工业业务可用流动性 €44.1bn",
  "雷诺集团":"汽车业务净现金 €6.57bn"
};
const CORPORATE_UPDATES = {
  "理想汽车":{sales:"11月交付45,250辆；累计交付190.79万辆",capital:"董事王兴12月1-10日减持1,866.82万股，套现约HK$0.83bn",management:"未见核心高管重大变动",source:"2026-12-14",flags:["sales","capital"]},
  "蔚来":{sales:"11月交付34,323辆；1-11月368,870辆，同比+32.7%",capital:"吉利入股蔚来能源30%；拟参与纯电研发合营企业并持股20%",management:"未见核心高管重大变动",source:"2026-12-10",flags:["sales","capital"]},
  "小米集团":{sales:"11月交付超50,000辆，连续两月超5万辆",capital:"年初至11月19日回购4.315亿股，金额约HK$13.1bn",management:"未见核心高管重大变动",source:"2026-12-01",flags:["sales","capital"]},
  "小鹏汽车":{sales:"11月交付60,041辆，同比+63%、环比+20%，创月度新高",capital:"未见重大股权或融资变动",management:"未见核心高管重大变动",source:"2026-11-30",flags:["sales"]},
  "比亚迪":{sales:"11月新能源车500,170辆；乘用车493,087辆；出口172,834辆",capital:"未见重大股权或融资变动",management:"未见核心高管重大变动",source:"2026-12-02",flags:["sales"]},
  "上汽集团":{sales:"11月整车439,097辆，同比-4.7%；新能源277,620辆，同比+32.6%",capital:"未见重大股权变动",management:"副总裁杨晓东辞职，11月6日起不再任职",source:"2026-12-01",flags:["sales","management"]},
  "吉利汽车":{sales:"11月销量312,237辆，同比+1%；新能源220,992辆；出口同比+155%",capital:"极氪私有化后已并入全资体系；持续披露关联交易",management:"安聪慧任董事长、淦家阅任CEO，李书福转任终身名誉主席",source:"2026-12-01",flags:["sales","capital","management"]},
  "广汽集团":{sales:"11月销量125,561辆，同比-30.1%；新能源68,862辆",capital:"拟转让广汽商贸物流51%股权，价格¥2.19bn；预计增厚归母净利约¥1.83bn",management:"重大资产重组推进中，管理责任边界需持续跟踪",source:"2026-12-05",flags:["sales","capital"]},
  "长安汽车":{sales:"11月销量242,315辆，同比-14.7%；新能源144,695辆，同比+14.7%",capital:"未见重大股权或融资变动",management:"赵非任董事长，叶沛任总裁；朱华荣辞任公司全部职务",source:"2026-12-03",flags:["sales","management"]},
  "长城汽车":{sales:"11月销量136,084辆，同比+2.2%；新能源54,241辆",capital:"未见重大股权或融资变动",management:"未见核心高管重大变动",source:"2026-12-02",flags:["sales"]},
  "岚图汽车":{sales:"11月交付13,047辆；1-11月141,558辆，同比+5%",capital:"完成上市主体切换后，继续跟踪股份及融资变化",management:"未见核心高管重大变动",source:"2026-12-01",flags:["sales"]},
  "北汽蓝谷":{sales:"11月销量48,007辆，同比+48.5%；1-11月243,885辆，同比+39.9%",capital:"北汽集团增持1,064万股，拟累计增持¥50m-100m",management:"未见核心高管重大变动",source:"2026-12-02",flags:["sales","capital"]},
  "赛力斯":{sales:"11月新能源车24,093辆，同比-56.4%",capital:"控股股东、董事高管及骨干完成增持，并持续推进股份回购",management:"核心管理层参与A/H股增持，治理绑定增强",source:"2026-12-01",flags:["sales","capital"]},
  "零跑汽车":{sales:"11月全球交付111,823辆，同比+59%；连续5月超10万辆",capital:"Stellantis仍为重要战略股东，海外合资架构持续扩张",management:"零跑国际任命Danilo Annese为CEO，9月1日起生效",source:"2026-12-01",flags:["sales","management"]},
  "江淮汽车":{sales:"11月销量31,834辆，同比-5.1%；尊界V800召回或影响部分车型销售",capital:"拟参与纯电研发合营企业并持股19%",management:"未见核心高管重大变动",source:"2026-12-19",flags:["sales","capital"]},
  "奇瑞汽车":{sales:"11月销量274,851辆，同比+0.8%；新能源130,267辆；出口183,599辆",capital:"11月持续回购H股；拟参与纯电研发合营企业并持股20%",management:"未见核心高管重大变动",source:"2026-12-10",flags:["sales","capital"]},
  "中国一汽":{sales:"集团未统一披露可比月度销量；红旗等品牌分散披露",capital:"非上市集团，未见重大资本结构公开变动",management:"未见集团核心高管重大变动",source:"持续监控",flags:[]},
  "大众汽车集团":{sales:"Q3全球交付188.53万辆，同比-14.3%；中国40.58万辆，同比-38.5%",capital:"未见控股结构重大变动",management:"Erika Rasch于10月1日就任集团人力资源董事",source:"2026-10-12",flags:["sales","management"]},
  "特斯拉":{sales:"Q3全球交付486,532辆；产量464,391辆",capital:"未见控股结构重大变动",management:"未见核心高管重大变动",source:"2026-10-21",flags:["sales"]},
  "宝马集团":{sales:"Q3全球交付551,072辆，同比-6.3%；中国114,355辆，同比-24.8%",capital:"未见控股结构重大变动",management:"未见核心高管重大变动",source:"2026-10-14",flags:["sales"]},
  "梅赛德斯-奔驰集团":{sales:"Q3乘用车销量407,232辆，同比-8%；Vans 84,421辆，同比+1%",capital:"未见控股结构重大变动",management:"未见核心高管重大变动",source:"2026-10-28",flags:["sales"]},
  "通用汽车":{sales:"Q3中国销量超358,000辆，新能源占比首次超过60%",capital:"完成$6bn回购后，新批准$20bn多年期股份回购授权",management:"未见核心高管重大变动",source:"2026-10-20",flags:["sales","capital"]},
  "福特汽车":{sales:"Q3销量待与公司正式发布统一口径",capital:"未见控股结构重大变动",management:"未见核心高管重大变动",source:"2026-10",flags:[]},
  "丰田汽车":{sales:"上半财年全球销量增长；中国业务仍需结合区域披露观察",capital:"未见控股结构重大变动",management:"公布2027年1月组织与高管调整，新设Toyota Robotics等组织",source:"2026-11-05",flags:["management"]},
  "本田汽车":{sales:"上半财年汽车销量156.9万辆；9月全球产量273,189辆，同比-12.0%",capital:"未见控股结构重大变动",management:"4月完成执行层及汽车研发组织调整",source:"2026-11-10",flags:["sales","management"]},
  "日产汽车":{sales:"上半财年全球零售141.0万辆，同比-4.7%；9月中国23,658辆，同比-61.6%",capital:"未见控股结构重大变动",management:"9月公布高级管理层调整，10月1日起生效",source:"2026-11-11",flags:["sales","management"]},
  "Stellantis":{sales:"Q3预计出货130万辆，同比-1%；欧洲+10%、北美-12%",capital:"公布五年€60bn战略投资与资本配置框架",management:"Ram、Jeep及欧洲品牌负责人于7-8月集中调整",source:"2026-10-13",flags:["capital","management"]},
  "现代汽车集团":{sales:"Q3全球零售931,211辆，同比-10.1%；中国14,674辆，同比-50.2%",capital:"未见控股结构重大变动",management:"未见核心高管重大变动",source:"2026-10-29",flags:["sales"]},
  "雷诺集团":{sales:"最近季度集团销量待正式报告确认",capital:"未见控股结构重大变动",management:"现任管理架构延续；未见近期核心高管重大变动",source:"2026-10",flags:[]}
};
function cashFlowValue(item){ return /^现金储备/.test(item.cash)?"季度未披露":item.cash }
function cashReserveValue(item){ return CASH_RESERVES[item.company]||"未披露" }

const STOCKS = [
 {name:"上汽集团",ticker:"600104.SH",symbol:"sh600104",market:"A股",currency:"CNY",url:"https://gu.qq.com/sh600104/gp"},
 {name:"比亚迪",ticker:"002594.SZ / 1211.HK",symbol:"sz002594",market:"A股 / 港股",currency:"CNY",url:"https://gu.qq.com/sz002594/gp"},
 {name:"长安汽车",ticker:"000625.SZ",symbol:"sz000625",market:"A股",currency:"CNY",url:"https://gu.qq.com/sz000625/gp"},
 {name:"长城汽车",ticker:"601633.SH / 2333.HK",symbol:"sh601633",market:"A股 / 港股",currency:"CNY",url:"https://gu.qq.com/sh601633/gp"},
 {name:"广汽集团",ticker:"601238.SH / 2238.HK",symbol:"sh601238",market:"A股 / 港股",currency:"CNY",url:"https://gu.qq.com/sh601238/gp"},
 {name:"北汽蓝谷",ticker:"600733.SH",symbol:"sh600733",market:"A股",currency:"CNY",url:"https://gu.qq.com/sh600733/gp"},
 {name:"赛力斯",ticker:"601127.SH",symbol:"sh601127",market:"A股",currency:"CNY",url:"https://gu.qq.com/sh601127/gp"},
 {name:"江淮汽车",ticker:"600418.SH",symbol:"sh600418",market:"A股",currency:"CNY",url:"https://gu.qq.com/sh600418/gp"},
 {name:"吉利汽车",ticker:"0175.HK",symbol:"hk00175",market:"港股",currency:"HKD",url:"https://gu.qq.com/hk00175/gp"},
 {name:"岚图汽车",ticker:"7489.HK",symbol:"hk07489",market:"港股",currency:"HKD",url:"https://gu.qq.com/hk07489/gp"},
 {name:"奇瑞汽车",ticker:"9973.HK",symbol:"hk09973",market:"港股",currency:"HKD",url:"https://gu.qq.com/hk09973/gp"},
 {name:"零跑汽车",ticker:"9863.HK",symbol:"hk09863",market:"港股",currency:"HKD",url:"https://gu.qq.com/hk09863/gp"},
 {name:"小米集团",ticker:"1810.HK",symbol:"hk01810",market:"港股",currency:"HKD",url:"https://gu.qq.com/hk01810/gp"},
 {name:"蔚来",ticker:"NIO.N / 9866.HK",symbol:"usNIO",market:"美股 / 港股",currency:"USD",url:"https://gu.qq.com/usNIO/gp"},
 {name:"理想汽车",ticker:"LI.O / 2015.HK",symbol:"usLI",market:"美股 / 港股",currency:"USD",url:"https://gu.qq.com/usLI/gp"},
 {name:"小鹏汽车",ticker:"XPEV.N / 9868.HK",symbol:"usXPEV",market:"美股 / 港股",currency:"USD",url:"https://gu.qq.com/usXPEV/gp"},
 {name:"特斯拉",ticker:"TSLA.O",symbol:"usTSLA",market:"美股",currency:"USD",url:"https://gu.qq.com/usTSLA/gp"},
 {name:"通用汽车",ticker:"GM.N",symbol:"usGM",market:"美股",currency:"USD",url:"https://gu.qq.com/usGM/gp"},
 {name:"福特汽车",ticker:"F.N",symbol:"usF",market:"美股",currency:"USD",url:"https://gu.qq.com/usF/gp"},
 {name:"丰田汽车",ticker:"TM.N",symbol:"usTM",market:"美股 / 东京",currency:"USD",url:"https://gu.qq.com/usTM/gp"},
 {name:"本田汽车",ticker:"HMC.N",symbol:"usHMC",market:"美股 / 东京",currency:"USD",url:"https://gu.qq.com/usHMC/gp"},
 {name:"大众汽车",ticker:"VOW3.DE",market:"德国",currency:"EUR",fallbackKey:"vow3",url:"https://www.volkswagen-group.com/en/share-15791"},
 {name:"宝马集团",ticker:"BMW.DE",market:"德国",currency:"EUR",fallbackKey:"bmw",url:"https://www.bmwgroup.com/en/investor-relations/bmw-shares.html"},
 {name:"梅赛德斯-奔驰",ticker:"MBG.DE",market:"德国",currency:"EUR",fallbackKey:"mbg",url:"https://group.mercedes-benz.com/investors/share/"},
 {name:"Stellantis",ticker:"STLAM.MI / STLA.N",symbol:"usSTLA",market:"欧洲 / 美股",currency:"USD",url:"https://gu.qq.com/usSTLA/gp"},
 {name:"现代汽车",ticker:"005380.KS",market:"韩国",currency:"KRW",fallbackKey:"hyundai",url:"https://www.hyundai.com/worldwide/en/company/ir/stock-information"}
];
const CHINA_STOCK_NAMES = new Set(["理想汽车","蔚来","小米集团","小鹏汽车","上汽集团","比亚迪","长安汽车","长城汽车","广汽集团","北汽蓝谷","赛力斯","江淮汽车","吉利汽车","岚图汽车","奇瑞汽车","零跑汽车"]);
const SORTED_STOCKS = [...STOCKS].sort((a,b)=>{
  const ap=FRONT_ORDER.indexOf(a.name), bp=FRONT_ORDER.indexOf(b.name);
  if(ap>=0 || bp>=0) return (ap>=0?ap:999)-(bp>=0?bp:999);
  const ac=CHINA_STOCK_NAMES.has(a.name), bc=CHINA_STOCK_NAMES.has(b.name);
  return ac===bc?0:ac?-1:1;
});
const FALLBACK_QUOTES = {
 vow3:{price:71.50,pct:-2.03,cap:35.82,date:"2026/07/28",trend:[72.98,71.50],cached:true},
 bmw:{price:56.96,pct:0.07,cap:34.16,date:"2026/07/28",trend:[56.92,56.96],cached:true},
 mbg:{price:45.32,pct:1.21,cap:43.11,date:"2026/07/27",trend:[44.78,45.32],cached:true},
 hyundai:{price:364000,pct:-9.68,cap:84083.61,date:"2026/07/28",trend:[403000,364000],cached:true},
 sh600104:{price:11.03,pct:2.41,cap:1267.93,date:"20260730",trend:[10.05,10.34,10.52,10.39,10.60,10.46,10.53,10.61,10.38,10.44,10.58,10.77,11.03],cached:true},
 sz002594:{price:95.64,pct:0.83,cap:8719.69,date:"20260730",trend:[90.18,91.76,94.14,93.47,93.92,94.30,91.57,92.65,91.89,92.40,93.35,94.85,95.64],cached:true},
 sz000625:{price:7.71,pct:2.53,cap:764.29,date:"20260730",trend:[6.824,7.034,7.19,7.11,7.28,7.20,7.21,7.33,7.20,7.26,7.31,7.52,7.71],cached:true},
 sh601633:{price:16.84,pct:1.32,cap:1440.40,date:"20260730",trend:[15.03,15.58,15.89,15.66,16.36,16.09,16.08,16.21,16.12,16.15,16.43,16.62,16.84],cached:true},
 sh601238:{price:5.52,pct:2.79,cap:562.88,date:"20260730",trend:[4.94,5.08,5.16,5.04,5.18,5.10,5.12,5.27,5.10,5.14,5.20,5.37,5.52],cached:true},
 sh600733:{price:6.10,pct:6.27,cap:388.40,date:"20260730",trend:[4.57,4.67,4.79,4.62,4.70,4.66,4.68,4.81,4.73,4.91,5.22,5.74,6.10],cached:true},
 sh601127:{price:60.40,pct:4.14,cap:1052.16,date:"20260730",trend:[53.38,55.89,56.37,54.30,55.61,55.51,55.98,56.38,54.33,55.41,55.93,58.00,60.40],cached:true},
 sh600418:{price:23.76,pct:7.17,cap:535.59,date:"20260730",trend:[22.50,22.50,22.97,21.35,21.05,20.80,20.61,20.77,19.64,20.43,20.96,22.17,23.76],cached:true},
 hk00175:{price:20.28,pct:-0.10,cap:2187.2241,date:"20260730",trend:[18.31,18.40,19.39,18.48,18.79,18.62,17.93,18.52,19.06,18.82,19.12,20.30,20.28],cached:true},
 hk09863:{price:41.28,pct:-2.13,cap:586.9243,date:"20260730",trend:[36.30,36.06,37.24,35.14,34.92,35.32,33.46,34.64,36.34,37.14,38.52,42.18,41.28],cached:true},
 hk01810:{price:30.96,pct:-2.89,cap:8000.2428,date:"20260730",trend:[26.04,25.86,27.50,26.88,27.74,27.42,26.68,27.14,26.72,28.68,29.26,31.88,30.96],cached:true},
 usNIO:{price:4.76,pct:1.71,cap:119.26975,date:"20260729",trend:[4.68,4.76],cached:true},
 usLI:{price:13.80,pct:4.47,cap:143.61395,date:"20260729",trend:[13.21,13.80],cached:true},
 usXPEV:{price:13.06,pct:2.75,cap:124.93113,date:"20260729",trend:[12.71,13.06],cached:true},
 usTSLA:{price:298.32,pct:-2.97,cap:11782.28979,date:"20260729",trend:[307.45,298.32],cached:true},
 usGM:{price:89.40,pct:-1.00,cap:784.44168,date:"20260729",trend:[90.30,89.40],cached:true},
 usF:{price:15.28,pct:2.14,cap:609.30462,date:"20260729",trend:[14.96,15.28],cached:true},
 usTM:{price:192.84,pct:3.51,cap:2283.42856,date:"20260729",trend:[186.30,192.84],cached:true},
 usHMC:{price:30.68,pct:1.32,cap:398.08123,date:"20260729",trend:[30.28,30.68],cached:true},
 usSTLA:{price:6.01,pct:4.34,cap:174.14022,date:"20260729",trend:[5.76,6.01],cached:true}
};

function Growth({value}) { const down=/^-|下降|亏损扩大|由盈转亏/.test(value); const up=/^\+|收窄/.test(value); return <span title={value} className={down?"down":up?"up":"neutral"}>{down?"▼ ":up?"▲ ":""}{value}</span> }
function Metric({value,type}) {
  const raw=String(value||"—");
  const isStatus=/未披露|未单列|季度未披露|—/.test(raw);
  let short=raw;
  if(!isStatus && type==="margin") {
    short=(raw.match(/-?\d+(?:\.\d+)?%\*?/)||[raw])[0];
  } else if(!isStatus && type==="profit") {
    short=(raw.match(/-?[¥$€₩]?\d+(?:\.\d+)?(?:bn|tn)?/)||[raw])[0];
    if(/亏损|亏损/.test(raw) && !short.startsWith("-")) short=`-${short}`;
  } else if(!isStatus && type==="cash") {
    short=(raw.match(/-?[¥$€₩]?\d+(?:\.\d+)?(?:bn|tn)?/)||[raw])[0];
  }
  return <span className="metric" title={raw}>{short}</span>
}
function InfoCell({item,type}) {
  const update=CORPORATE_UPDATES[item.company]||{sales:"待核验",capital:"待核验",management:"待核验",source:"持续监控",flags:[]};
  const emphasized=update.flags.includes(type);
  return <td className={`info-cell ${emphasized?"important":""}`}><span>{update[type]}</span>{emphasized&&<strong>重要变化</strong>}<small>更新：{update.source}</small></td>
}
function formatMarketCap(stock,value){
 if(!Number.isFinite(value)) return "—";
 if(stock.currency==="CNY") return `¥${value.toFixed(2)}亿`;
 if(stock.currency==="HKD") return `HK$${value.toFixed(2)}亿`;
 if(stock.currency==="EUR") return `€${value.toFixed(2)}bn`;
 if(stock.currency==="KRW") return `₩${value.toFixed(2)}bn`;
 return `$${(value/10).toFixed(2)}bn`;
}
function displayQuoteDate(value=""){const digits=String(value).replace(/\D/g,"");return digits.length>=8?`${digits.slice(0,4)}-${digits.slice(4,6)}-${digits.slice(6,8)}`:value}
function stockSource(stock){return stock.symbol?"腾讯证券":"官方投资者关系"}
function App(){
 const [quotes,setQuotes]=React.useState(FALLBACK_QUOTES); const [status,setStatus]=React.useState("显示最近行情"); const [scope,setScope]=React.useState("全部");
 const refreshMarketQuotes=React.useCallback(async()=>{setStatus("正在刷新");const rs=await Promise.allSettled(SORTED_STOCKS.filter(s=>s.symbol).map(async s=>{const u=`https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=${s.symbol},day,,,12,qfq`;const response=await fetch(u,{cache:"no-store"});if(!response.ok)throw Error();const p=await response.json();const x=p?.data?.[s.symbol];const q=x?.qt?.[s.symbol];const rows=x?.qfqday||x?.day||[];if(!q)throw Error();return [s.symbol,{price:Number(q[3]),pct:Number(q[32]),cap:Number(q[45]),date:String(q[30]||"").replace(/\D/g,"").slice(0,8),trend:rows.map(r=>Number(r[2])).filter(Number.isFinite),cached:false}] }));const live={};rs.forEach(r=>r.status==="fulfilled"&&(live[r.value[0]]=r.value[1]));setQuotes(current=>{const next={...current,...live};try{localStorage.setItem("vehicle-financial-market-quotes-v1",JSON.stringify(next))}catch(error){}return next});const expected=SORTED_STOCKS.filter(s=>s.symbol).length;setStatus(Object.keys(live).length===expected?"行情已同步":Object.keys(live).length?"部分行情已同步":"显示最近行情")},[]);
 React.useEffect(()=>{try{const cached=JSON.parse(localStorage.getItem("vehicle-financial-market-quotes-v1")||"null");if(cached)setQuotes(current=>({...current,...cached}))}catch(error){}refreshMarketQuotes()},[refreshMarketQuotes]);
 const filtered=SORTED_STOCKS.filter(s=>scope==="全部"||(scope==="中国上市主体"&&CHINA_STOCK_NAMES.has(s.name))||(scope==="海外母公司"&&!CHINA_STOCK_NAMES.has(s.name)));
 return <div className="shell">
  <header><div><div className="eyebrow">CHINA PASSENGER VEHICLE FINANCIAL DASHBOARD</div><h1>中国乘用车企业财报与资本市场看板</h1><p>中国本土车企 · 新势力 · 在华合资车企海外母公司</p></div><div className="meta"><strong><i></i>数据核验至 2026-12-23</strong><span>内部研究 · 原始披露可追溯</span></div></header>
  <main>
   <section className="summary"><div><span>财报覆盖企业</span><strong>{SORTED_FINANCIALS.length}</strong></div><div><span>全部显示</span><strong>{SORTED_FINANCIALS.length}</strong></div><div><span>上市主体</span><strong>{SORTED_STOCKS.length}</strong></div><div><span>覆盖市场</span><strong>7</strong></div></section>
   <section className="panel"><div className="panel-head"><div><b>01</b><h2>最新业绩与财报关键指标</h2><p>财务、销量、资本与高管动态 · 醒目标记仅用于正式披露的重要变化</p></div><span>{SORTED_FINANCIALS.length} 家全部显示</span></div>
    <div className="table-wrap"><table><thead><tr><th>企业 / 报告期</th><th>收入</th><th>收入增长</th><th>利润</th><th>利润率</th><th>利润变化</th><th>现金流</th><th>现金储备</th><th>销量动态</th><th>资本动态</th><th>高管动态</th><th>经营解读</th></tr></thead><tbody>{SORTED_FINANCIALS.map(x=><tr key={x.company}><td><a href={x.url} target="_blank"><strong>{x.company}</strong><small>{x.region} · {x.period} ↗</small></a></td><td><Metric value={x.revenue}/></td><td><Growth value={x.growth}/></td><td><Metric value={x.profit} type="profit"/></td><td><Metric value={x.margin} type="margin"/></td><td><Growth value={x.profitGrowth}/></td><td><Metric value={cashFlowValue(x)} type="cash"/></td><td><Metric value={cashReserveValue(x)} type="cash"/></td><InfoCell item={x} type="sales"/><InfoCell item={x} type="capital"/><InfoCell item={x} type="management"/><td className="view">{x.view}<small>披露：{x.fresh}</small></td></tr>)}</tbody></table></div>
    <div className="note">* 根据正式披露值整理。销量可能采用交付、批发、集团销量或出货口径，已在单元格中注明；“重要变化”用于显著销量波动、重大股权/融资交易或核心管理层调整。未披露不以媒体估算补齐。</div>
   </section>
   <section className="panel stock-panel"><div className="panel-head"><div><b>02</b><h2>股市综合看板</h2><p>对应实际上市主体 · 最近交易日或盘中行情 · 不同币种不做市值合计</p></div><div className="market-actions"><span className={`market-status ${status==="行情已同步"?"live":status==="部分行情已同步"?"partial":"cached"}`}><span></span>{status}</span><button className={`market-refresh ${status==="正在刷新"?"loading":""}`} type="button" onClick={refreshMarketQuotes} disabled={status==="正在刷新"} title="手动刷新最新行情" aria-label="手动刷新最新行情"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.34 5.66M20 5v6h-6"/></svg><span>{status==="正在刷新"?"刷新中":"刷新"}</span></button></div></div>
    <div className="stock-summary"><div><span>覆盖上市公司</span><strong>{SORTED_STOCKS.length}</strong></div><div><span>中国上市主体</span><strong>{SORTED_STOCKS.filter(s=>CHINA_STOCK_NAMES.has(s.name)).length}</strong></div><div><span>海外母公司</span><strong>{SORTED_STOCKS.filter(s=>!CHINA_STOCK_NAMES.has(s.name)).length}</strong></div></div>
    <div className="controls">{["全部","中国上市主体","海外母公司"].map(x=><button className={scope===x?"active":""} onClick={()=>setScope(x)} key={x}>{x}</button>)}</div>
    <div className="stock-list" role="list">{filtered.map(s=>{const q=quotes[s.symbol||s.fallbackKey]||{};const state=q.pct>0?"up":q.pct<0?"down":"pending";return <a href={s.url} target="_self" className="stock-row" key={s.name} role="listitem" aria-label={`${s.name} ${s.ticker} 行情来源`}><div className="stock-identity"><strong>{s.name}</strong><span>{s.ticker} · {s.market}</span><em>{displayQuoteDate(q.date)||"待同步"}{q.cached?" · 最近缓存":""}</em></div><StockSparkline values={q.trend} state={state}/><div className={`stock-quote ${state}`}><strong>{Number.isFinite(q.price)?q.price.toFixed(s.currency==="EUR"?3:2):"—"}</strong><span>{Number.isFinite(q.pct)?`${q.pct>0?"+":""}${q.pct.toFixed(2)}%`:"收盘价"}</span></div><div className="stock-cap"><span>市值</span><strong>{formatMarketCap(s,q.cap)}</strong></div><div className="stock-source">{stockSource(s)} ↗</div></a>})}</div>
    <div className="note">行情优先由腾讯证券公开接口在页面打开时同步；德国、韩国市场显示最近公开行情快照，并保留官方投资者关系入口。价格仅作信息展示，不构成投资建议。</div>
   </section>
  </main><footer>数据来源：上市公司公告、交易所文件及企业投资者关系页面 · 财报与行情存在披露及交易时差 · 点击企业名称或股票行查看原始来源</footer>
 </div>
}
function makeSparkPath(values=[]){if(values.length<2)return "M2 18 L88 18";const min=Math.min(...values),max=Math.max(...values),span=max-min||1;return values.map((value,index)=>`${index?"L":"M"}${2+(86*index/(values.length-1))} ${32-(28*(value-min)/span)}`).join(" ")}
function StockSparkline({state="pending",values=[]}){const path=makeSparkPath(values);return <svg className={`stock-sparkline ${state}`} viewBox="0 0 90 36" preserveAspectRatio="none" aria-hidden="true"><path className="spark-area" d={`${path} L88 36 L2 36 Z`}/><path className="spark-line" d={path}/></svg>}
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
