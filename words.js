// 词库：第 1 天从 START_DATE 开始，之后每天自动换下一组 10 个词。
// 要加新词，在 DAYS 末尾继续追加一组即可（按顺序，第 31 天、第 32 天……）。
// 格式：["英文", "中文意思"]
const START_DATE = "2026-12-10";

const DAYS = [
  // 第 1 天
  [["appointment", "预约"], ["available", "有空的，可用的"], ["include", "包含"], ["confirm", "确认"], ["cancel", "取消"],
   ["delay", "延误，推迟"], ["discount", "折扣"], ["arrange", "安排"], ["reply", "回复"], ["experience", "经验，经历"]],
  // 第 2 天：工作
  [["schedule", "日程安排"], ["deadline", "截止日期"], ["colleague", "同事"], ["manager", "经理"], ["department", "部门"],
   ["report", "报告，汇报"], ["project", "项目"], ["task", "任务"], ["attend", "参加，出席"], ["prepare", "准备"]],
  // 第 3 天：沟通
  [["message", "消息"], ["mention", "提到"], ["explain", "解释"], ["suggest", "建议"], ["agree", "同意"],
   ["discuss", "讨论"], ["repeat", "重复"], ["describe", "描述"], ["inform", "通知"], ["respond", "回应"]],
  // 第 4 天：出行
  [["passport", "护照"], ["luggage", "行李"], ["flight", "航班"], ["airport", "机场"], ["departure", "出发，离港"],
   ["arrival", "到达"], ["destination", "目的地"], ["reserve", "预订"], ["journey", "旅程"], ["abroad", "在国外"]],
  // 第 5 天：购物和钱
  [["receipt", "收据"], ["refund", "退款"], ["purchase", "购买"], ["customer", "顾客"], ["quality", "质量"],
   ["expensive", "昂贵的"], ["afford", "买得起，负担得起"], ["payment", "付款"], ["bill", "账单"], ["budget", "预算"]],
  // 第 6 天：健康
  [["hospital", "医院"], ["medicine", "药"], ["patient", "病人"], ["symptom", "症状"], ["pain", "疼痛"],
   ["fever", "发烧"], ["healthy", "健康的"], ["exercise", "锻炼"], ["prescription", "处方"], ["recover", "康复"]],
  // 第 7 天：时间
  [["weekend", "周末"], ["usually", "通常"], ["recently", "最近"], ["immediately", "立刻"], ["eventually", "最终"],
   ["occasionally", "偶尔"], ["period", "时期，一段时间"], ["moment", "片刻，时刻"], ["future", "未来"], ["previous", "以前的"]],
  // 第 8 天：情绪
  [["nervous", "紧张的"], ["confident", "自信的"], ["disappointed", "失望的"], ["satisfied", "满意的"], ["worried", "担心的"],
   ["excited", "兴奋的"], ["embarrassed", "尴尬的"], ["grateful", "感激的"], ["curious", "好奇的"], ["relaxed", "放松的"]],
  // 第 9 天：居家
  [["furniture", "家具"], ["appliance", "家用电器"], ["neighbor", "邻居"], ["rent", "租金，租"], ["repair", "修理"],
   ["electricity", "电"], ["apartment", "公寓"], ["garage", "车库"], ["laundry", "要洗的衣服，洗衣"], ["landlord", "房东"]],
  // 第 10 天：开车和交通
  [["vehicle", "车辆"], ["traffic", "交通"], ["license", "执照，驾照"], ["insurance", "保险"], ["tire", "轮胎"],
   ["fuel", "燃料，油"], ["accident", "事故"], ["highway", "高速公路"], ["route", "路线"], ["passenger", "乘客"]],
  // 第 11 天：饮食
  [["ingredient", "原料，配料"], ["recipe", "食谱"], ["delicious", "美味的"], ["vegetable", "蔬菜"], ["dessert", "甜点"],
   ["menu", "菜单"], ["order", "点菜，订单"], ["taste", "味道，尝"], ["restaurant", "餐厅"], ["portion", "一份（食物）"]],
  // 第 12 天：学习
  [["knowledge", "知识"], ["improve", "提高"], ["practice", "练习"], ["vocabulary", "词汇"], ["grammar", "语法"],
   ["pronounce", "发音"], ["translate", "翻译"], ["mistake", "错误"], ["lesson", "课"], ["progress", "进步"]],
  // 第 13 天：常用动词
  [["achieve", "实现，达到"], ["avoid", "避免"], ["compare", "比较"], ["consider", "考虑"], ["decide", "决定"],
   ["depend", "依靠，取决于"], ["expect", "期待，预期"], ["manage", "管理，设法做到"], ["provide", "提供"], ["require", "需要，要求"]],
  // 第 14 天：常用形容词
  [["essential", "必不可少的"], ["necessary", "必要的"], ["possible", "可能的"], ["complicated", "复杂的"], ["convenient", "方便的"],
   ["comfortable", "舒适的"], ["popular", "受欢迎的"], ["similar", "相似的"], ["various", "各种各样的"], ["serious", "严重的，认真的"]],
  // 第 15 天：职场
  [["salary", "工资"], ["contract", "合同"], ["interview", "面试"], ["promotion", "晋升，促销"], ["employee", "员工"],
   ["company", "公司"], ["career", "职业生涯"], ["position", "职位，位置"], ["responsible", "负责的"], ["resign", "辞职"]],
  // 第 16 天：邮件用语
  [["attachment", "附件"], ["regarding", "关于"], ["request", "请求"], ["urgent", "紧急的"], ["update", "更新，最新情况"],
   ["reminder", "提醒"], ["forward", "转发"], ["sincerely", "真诚地（信件结尾）"], ["apologize", "道歉"], ["appreciate", "感激"]],
  // 第 17 天：天气和自然
  [["temperature", "温度"], ["forecast", "预报"], ["breeze", "微风"], ["humid", "潮湿的"], ["storm", "暴风雨"],
   ["season", "季节"], ["degree", "度"], ["environment", "环境"], ["desert", "沙漠"], ["climate", "气候"]],
  // 第 18 天：家庭和社交
  [["relative", "亲戚"], ["generation", "一代人"], ["nephew", "侄子，外甥"], ["spouse", "配偶"], ["sibling", "兄弟姐妹"],
   ["married", "已婚的"], ["invite", "邀请"], ["celebrate", "庆祝"], ["guest", "客人"], ["friendship", "友谊"]],
  // 第 19 天：城市
  [["building", "建筑"], ["downtown", "市中心"], ["entrance", "入口"], ["exit", "出口"], ["direction", "方向"],
   ["distance", "距离"], ["nearby", "附近的"], ["crowded", "拥挤的"], ["public", "公共的"], ["station", "车站"]],
  // 第 20 天：问题和解决
  [["issue", "问题"], ["solution", "解决方案"], ["complaint", "投诉"], ["damage", "损坏"], ["broken", "坏了的"],
   ["fix", "修好"], ["support", "支持，帮助"], ["error", "错误"], ["risk", "风险"], ["reason", "原因"]],
  // 第 21 天：数量
  [["amount", "数量，金额"], ["total", "总数"], ["average", "平均"], ["percent", "百分之……"], ["increase", "增加"],
   ["decrease", "减少"], ["double", "两倍"], ["estimate", "估计"], ["quarter", "四分之一，季度"], ["several", "几个"]],
  // 第 22 天：科技
  [["software", "软件"], ["password", "密码"], ["account", "账户"], ["download", "下载"], ["website", "网站"],
   ["online", "在线的"], ["connect", "连接"], ["device", "设备"], ["battery", "电池"], ["screen", "屏幕"]],
  // 第 23 天：表达观点
  [["opinion", "观点"], ["prefer", "更喜欢"], ["recommend", "推荐"], ["believe", "相信"], ["probably", "大概"],
   ["certainly", "当然，肯定"], ["actually", "实际上"], ["especially", "尤其"], ["however", "然而"], ["although", "虽然"]],
  // 第 24 天：动作
  [["borrow", "借入"], ["lend", "借出"], ["return", "归还，返回"], ["deliver", "递送"], ["collect", "收集，领取"],
   ["choose", "选择"], ["replace", "替换"], ["remove", "去除"], ["receive", "收到"], ["carry", "携带"]],
  // 第 25 天：性格
  [["honest", "诚实的"], ["polite", "礼貌的"], ["friendly", "友好的"], ["generous", "慷慨的"], ["lazy", "懒惰的"],
   ["careful", "小心的"], ["creative", "有创造力的"], ["reliable", "可靠的"], ["ambitious", "有抱负的"], ["humble", "谦虚的"]],
  // 第 26 天：活动
  [["event", "活动"], ["ceremony", "仪式"], ["festival", "节日"], ["anniversary", "周年纪念"], ["reception", "招待会，前台"],
   ["gift", "礼物"], ["occasion", "场合"], ["announce", "宣布"], ["participate", "参加"], ["audience", "观众"]],
  // 第 27 天：身体和运动
  [["muscle", "肌肉"], ["shoulder", "肩膀"], ["stomach", "胃，肚子"], ["exhausted", "筋疲力尽的"], ["energy", "精力"],
   ["competition", "比赛"], ["opponent", "对手"], ["score", "得分"], ["train", "训练"], ["injury", "受伤"]],
  // 第 28 天：做事
  [["process", "过程"], ["method", "方法"], ["result", "结果"], ["effect", "影响，效果"], ["cause", "原因，导致"],
   ["plan", "计划"], ["goal", "目标"], ["step", "步骤"], ["detail", "细节"], ["option", "选项"]],
  // 第 29 天：银行
  [["currency", "货币"], ["transfer", "转账"], ["balance", "余额"], ["cash", "现金"], ["credit", "信用"],
   ["loan", "贷款"], ["interest", "利息，兴趣"], ["deposit", "存款，押金"], ["withdraw", "取钱"], ["fee", "费用"]],
  // 第 30 天：常用名词
  [["advice", "建议"], ["information", "信息"], ["opportunity", "机会"], ["challenge", "挑战"], ["benefit", "好处"],
   ["purpose", "目的"], ["attention", "注意"], ["difference", "区别"], ["decision", "决定"], ["success", "成功"]],
];
