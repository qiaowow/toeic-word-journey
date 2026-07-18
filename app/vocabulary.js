// The vocabulary is authored for this app and grouped by common TOEIC workplace contexts.
// It is not an official ETS frequency ranking and does not reproduce a commercial word list.

const topicSeeds = [
  {
    id: "office",
    name: "办公室与设备",
    words: `
agenda|议程|n.|meeting agenda|会议议程
stationery|文具|n.|office stationery|办公文具
printer|打印机|n.|color printer|彩色打印机
copier|复印机|n.|office copier|办公室复印机
document|文件|n.|official document|正式文件
folder|文件夹|n.|shared folder|共享文件夹
cabinet|文件柜|n.|filing cabinet|文件柜
desk|办公桌|n.|reception desk|接待台
workstation|工作台|n.|computer workstation|电脑工作台
supply|用品|n.|office supplies|办公用品
equipment|设备|n.|safety equipment|安全设备
maintenance|维护|n.|regular maintenance|定期维护
repair|修理|v.|repair the machine|修理机器
replace|更换|v.|replace a cartridge|更换墨盒
operate|操作|v.|operate the copier|操作复印机
install|安装|v.|install new software|安装新软件
access|访问|v.|access the shared drive|访问共享磁盘
available|可用的|adj.|readily available|随时可用的
convenient|方便的|adj.|convenient location|便利的位置
facility|设施|n.|office facilities|办公设施`,
  },
  {
    id: "meetings",
    name: "会议与演示",
    words: `
meeting|会议|n.|weekly meeting|每周会议
conference|会议；研讨会|n.|industry conference|行业会议
participant|参与者|n.|meeting participant|参会者
presentation|演示；报告|n.|sales presentation|销售演示
proposal|提案|n.|business proposal|商业提案
discussion|讨论|n.|group discussion|小组讨论
minutes|会议纪要|n.|meeting minutes|会议纪要
objective|目标|n.|clear objective|明确目标
summarize|总结|v.|summarize the findings|总结调查结果
clarify|澄清|v.|clarify a point|澄清要点
emphasize|强调|v.|emphasize the benefits|强调优势
demonstrate|演示；证明|v.|demonstrate a product|演示产品
audience|听众|n.|target audience|目标听众
attend|出席|v.|attend a briefing|参加简报会
postpone|推迟|v.|postpone the meeting|推迟会议
reschedule|重新安排|v.|reschedule an appointment|重新安排约见
conclude|结束；得出结论|v.|conclude the session|结束会议
consensus|共识|n.|reach a consensus|达成共识
feedback|反馈|n.|constructive feedback|建设性反馈
visual|视觉资料|n.|presentation visual|演示图表`,
  },
  {
    id: "scheduling",
    name: "日程与时间",
    words: `
schedule|日程；安排|n.|busy schedule|繁忙日程
appointment|预约；约见|n.|client appointment|客户约见
deadline|截止日期|n.|project deadline|项目截止日期
calendar|日历；日程表|n.|shared calendar|共享日历
duration|持续时间|n.|expected duration|预计时长
delay|延误|n.|unexpected delay|意外延误
promptly|及时地|adv.|respond promptly|及时回复
advance|提前|n.|in advance|提前
upcoming|即将到来的|adj.|upcoming event|即将举行的活动
temporary|临时的|adj.|temporary arrangement|临时安排
permanent|长期的；永久的|adj.|permanent position|长期职位
flexible|灵活的|adj.|flexible hours|弹性工作时间
urgent|紧急的|adj.|urgent request|紧急请求
notify|通知|v.|notify all staff|通知全体员工
confirm|确认|v.|confirm the date|确认日期
arrange|安排|v.|arrange a visit|安排参观
reserve|预订|v.|reserve a room|预订房间
cancel|取消|v.|cancel a booking|取消预订
extend|延长|v.|extend the deadline|延长截止日期
punctual|准时的|adj.|punctual employee|守时的员工`,
  },
  {
    id: "communication",
    name: "邮件与沟通",
    words: `
correspondence|通信；往来信件|n.|business correspondence|商务通信
recipient|收件人|n.|email recipient|邮件收件人
attachment|附件|n.|email attachment|邮件附件
inquiry|询问|n.|customer inquiry|客户询问
response|回复；反应|n.|written response|书面回复
announcement|公告|n.|official announcement|正式公告
memo|备忘录|n.|internal memo|内部备忘录
newsletter|简报|n.|monthly newsletter|月度简报
contact|联系|v.|contact the supplier|联系供应商
forward|转发|v.|forward the message|转发消息
reply|回复|v.|reply by Friday|周五前回复
mention|提及|v.|mention the change|提及变更
inform|告知|v.|inform the team|告知团队
request|请求|v.|request more details|索取更多细节
apologize|道歉|v.|apologize for the delay|为延误道歉
sincerely|诚挚地|adv.|sincerely appreciate|由衷感谢
address|处理；说明|v.|address a concern|处理关切
distribute|分发|v.|distribute the notice|分发通知
publish|发布|v.|publish an update|发布更新
subscribe|订阅|v.|subscribe to alerts|订阅提醒`,
  },
  {
    id: "hiring",
    name: "招聘与入职",
    words: `
applicant|申请人|n.|job applicant|求职申请人
candidate|候选人|n.|qualified candidate|合格候选人
vacancy|职位空缺|n.|fill a vacancy|填补职位空缺
qualification|资格；资历|n.|required qualification|必备资格
resume|简历|n.|updated resume|更新后的简历
interview|面试|n.|job interview|求职面试
recruit|招聘|v.|recruit new staff|招聘新员工
hire|雇用|v.|hire an assistant|雇用助理
employ|雇用|v.|employ local workers|雇用本地员工
position|职位|n.|full-time position|全职职位
occupation|职业|n.|current occupation|当前职业
career|职业生涯|n.|career opportunity|职业机会
reference|推荐人；证明|n.|professional reference|职业推荐人
experienced|有经验的|adj.|experienced manager|经验丰富的经理
eligible|符合条件的|adj.|eligible applicant|符合条件的申请人
requirement|要求|n.|minimum requirement|最低要求
submit|提交|v.|submit an application|提交申请
select|挑选|v.|select a finalist|选出最终候选人
orientation|入职培训|n.|employee orientation|员工入职培训
probation|试用期|n.|probation period|试用期`,
  },
  {
    id: "performance",
    name: "培训与绩效",
    words: `
training|培训|n.|staff training|员工培训
workshop|研讨班|n.|practical workshop|实践研讨班
skill|技能|n.|communication skills|沟通技能
performance|绩效；表现|n.|job performance|工作表现
evaluation|评估|n.|annual evaluation|年度评估
achievement|成就|n.|major achievement|重大成就
improve|改善|v.|improve efficiency|提高效率
develop|培养；开发|v.|develop new skills|培养新技能
participate|参加|v.|participate actively|积极参与
complete|完成|v.|complete an assignment|完成任务
assignment|任务|n.|training assignment|培训任务
supervisor|主管|n.|direct supervisor|直属主管
mentor|导师|n.|experienced mentor|经验丰富的导师
productive|高效的；富有成效的|adj.|productive meeting|富有成效的会议
efficient|高效的|adj.|efficient workflow|高效工作流程
capable|有能力的|adj.|capable team|有能力的团队
professional|专业的|adj.|professional manner|专业态度
progress|进展|n.|steady progress|稳步进展
target|指标；目标|n.|performance target|绩效目标
certificate|证书|n.|training certificate|培训证书`,
  },
  {
    id: "compensation",
    name: "薪酬与福利",
    words: `
salary|薪水|n.|annual salary|年薪
wage|工资|n.|hourly wage|时薪
payroll|工资单|n.|monthly payroll|月度工资单
bonus|奖金|n.|performance bonus|绩效奖金
commission|佣金|n.|sales commission|销售佣金
pension|养老金|n.|company pension|公司养老金
insurance|保险|n.|health insurance|健康保险
allowance|津贴|n.|travel allowance|差旅津贴
benefit|福利|n.|employee benefits|员工福利
compensation|报酬；补偿|n.|fair compensation|合理报酬
promotion|晋升|n.|earn a promotion|获得晋升
raise|加薪|n.|salary raise|加薪
overtime|加班|n.|work overtime|加班
leave|休假|n.|paid leave|带薪休假
vacation|假期|n.|annual vacation|年假
retirement|退休|n.|retirement plan|退休计划
reimburse|报销|v.|reimburse expenses|报销费用
expense|费用|n.|business expense|商务费用
incentive|激励措施|n.|financial incentive|经济激励
deduction|扣除额|n.|tax deduction|税款扣除`,
  },
  {
    id: "sales",
    name: "销售与交易",
    words: `
sale|销售|n.|online sale|线上销售
revenue|营业收入|n.|sales revenue|销售收入
profit|利润|n.|net profit|净利润
customer|顾客|n.|loyal customer|忠实顾客
client|客户|n.|corporate client|企业客户
order|订单|n.|large order|大额订单
purchase|购买|n.|online purchase|网上购买
discount|折扣|n.|special discount|特别折扣
quotation|报价单|n.|price quotation|价格报价
invoice|发票|n.|issue an invoice|开具发票
transaction|交易|n.|secure transaction|安全交易
demand|需求|n.|market demand|市场需求
negotiate|谈判|v.|negotiate a price|协商价格
deal|交易；协议|n.|business deal|商业交易
contract|合同|n.|sign a contract|签署合同
account|客户账户|n.|key account|重要客户
representative|代表|n.|sales representative|销售代表
wholesale|批发|n.|wholesale price|批发价
retail|零售|n.|retail business|零售业务
merchandise|商品|n.|quality merchandise|优质商品`,
  },
  {
    id: "marketing",
    name: "市场与广告",
    words: `
market|市场|n.|international market|国际市场
campaign|营销活动|n.|advertising campaign|广告活动
advertisement|广告|n.|online advertisement|线上广告
brand|品牌|n.|leading brand|领先品牌
product|产品|n.|new product|新产品
launch|发布；上市|v.|launch a service|推出服务
publicity|宣传|n.|free publicity|免费宣传
consumer|消费者|n.|consumer behavior|消费者行为
survey|调查|n.|market survey|市场调查
trend|趋势|n.|current trend|当前趋势
strategy|策略|n.|marketing strategy|营销策略
competitor|竞争对手|n.|major competitor|主要竞争对手
attract|吸引|v.|attract new buyers|吸引新买家
segment|细分市场|n.|market segment|细分市场
advertise|做广告|v.|advertise online|在线投放广告
sponsor|赞助|v.|sponsor an event|赞助活动
brochure|宣传册|n.|product brochure|产品宣传册
catalog|目录|n.|digital catalog|电子目录
display|陈列；展示|n.|window display|橱窗陈列
loyalty|忠诚度|n.|customer loyalty|客户忠诚度`,
  },
  {
    id: "customer-service",
    name: "客户服务",
    words: `
service|服务|n.|customer service|客户服务
complaint|投诉|n.|customer complaint|客户投诉
refund|退款|n.|full refund|全额退款
exchange|换货|n.|product exchange|商品换货
warranty|保修|n.|one-year warranty|一年保修
satisfaction|满意度|n.|customer satisfaction|客户满意度
resolve|解决|v.|resolve an issue|解决问题
assist|协助|v.|assist a caller|协助来电者
support|支持|n.|technical support|技术支持
courteous|礼貌的|adj.|courteous response|礼貌的回复
dissatisfied|不满意的|adj.|dissatisfied buyer|不满意的买家
defective|有缺陷的|adj.|defective item|有缺陷的商品
return|退还|v.|return a product|退还商品
policy|政策；规定|n.|return policy|退货政策
receipt|收据|n.|original receipt|原始收据
guarantee|保证|n.|money-back guarantee|退款保证
inconvenience|不便|n.|cause inconvenience|造成不便
recommend|推荐|v.|recommend an option|推荐方案
resolution|解决办法|n.|quick resolution|快速解决
accommodate|满足；适应|v.|accommodate a request|满足请求`,
  },
  {
    id: "contracts",
    name: "采购与合同",
    words: `
supplier|供应商|n.|approved supplier|获准供应商
vendor|卖方；供应商|n.|local vendor|本地供应商
procurement|采购|n.|procurement process|采购流程
bid|投标|n.|competitive bid|竞争性投标
tender|招标|n.|public tender|公开招标
terms|条款|n.|payment terms|付款条款
condition|条件|n.|contract condition|合同条件
agreement|协议|n.|written agreement|书面协议
clause|条款|n.|termination clause|终止条款
obligation|义务|n.|legal obligation|法律义务
approve|批准|v.|approve a purchase|批准采购
authorize|授权|v.|authorize payment|授权付款
signature|签名|n.|electronic signature|电子签名
renew|续签|v.|renew an agreement|续签协议
expire|到期|v.|expire next month|下月到期
comply|遵守|v.|comply with terms|遵守条款
quantity|数量|n.|minimum quantity|最低数量
specification|规格|n.|technical specification|技术规格
sourcing|寻源采购|n.|global sourcing|全球寻源
installment|分期付款|n.|monthly installment|每月分期款`,
  },
  {
    id: "accounting",
    name: "财务与会计",
    words: `
budget|预算|n.|annual budget|年度预算
cost|成本|n.|operating cost|运营成本
income|收入|n.|taxable income|应税收入
expenditure|支出|n.|capital expenditure|资本支出
balance|余额|n.|account balance|账户余额
asset|资产|n.|company asset|公司资产
liability|负债|n.|current liability|流动负债
equity|权益；股本|n.|shareholder equity|股东权益
audit|审计|n.|internal audit|内部审计
accountant|会计师|n.|certified accountant|注册会计师
fiscal|财政的|adj.|fiscal year|财政年度
quarterly|季度的|adj.|quarterly report|季度报告
annual|年度的|adj.|annual statement|年度报表
estimate|估算|n.|cost estimate|成本估算
forecast|预测|n.|sales forecast|销售预测
allocate|分配|v.|allocate funds|分配资金
calculate|计算|v.|calculate tax|计算税款
statement|报表|n.|financial statement|财务报表
tax|税|n.|corporate tax|企业税
debt|债务|n.|outstanding debt|未偿债务`,
  },
  {
    id: "banking",
    name: "银行与投资",
    words: `
bank|银行|n.|commercial bank|商业银行
deposit|存款|n.|cash deposit|现金存款
withdraw|取款|v.|withdraw cash|提取现金
transfer|转账|v.|transfer funds|转移资金
loan|贷款|n.|business loan|商业贷款
interest|利息|n.|interest rate|利率
credit|信用；信贷|n.|credit limit|信用额度
currency|货币|n.|foreign currency|外币
rate|比率；费率|n.|exchange rate|汇率
fund|基金；资金|n.|investment fund|投资基金
investment|投资|n.|long-term investment|长期投资
stock|股票|n.|company stock|公司股票
shareholder|股东|n.|major shareholder|大股东
dividend|股息|n.|annual dividend|年度股息
portfolio|投资组合|n.|diverse portfolio|多元投资组合
branch|分行|n.|local branch|本地分行
teller|银行柜员|n.|bank teller|银行柜员
mortgage|抵押贷款|n.|home mortgage|住房抵押贷款
savings|储蓄|n.|savings account|储蓄账户
financial|财务的|adj.|financial advice|财务建议`,
  },
  {
    id: "risk",
    name: "保险与风险",
    words: `
coverage|保险范围|n.|full coverage|全面保障
premium|保险费|n.|monthly premium|每月保费
claim|索赔|n.|insurance claim|保险索赔
risk|风险|n.|financial risk|财务风险
loss|损失|n.|unexpected loss|意外损失
damage|损害|n.|property damage|财产损失
protect|保护|v.|protect an asset|保护资产
accident|事故|n.|workplace accident|工作场所事故
insurer|保险公司|n.|licensed insurer|持牌保险公司
insured|被保险人|n.|named insured|记名被保险人
beneficiary|受益人|n.|primary beneficiary|第一受益人
incident|事件；事故|n.|report an incident|报告事故
assess|评估|v.|assess the damage|评估损失
exposure|风险敞口|n.|risk exposure|风险敞口
protection|保护；保障|n.|consumer protection|消费者保护
uncertainty|不确定性|n.|market uncertainty|市场不确定性
recover|追回；恢复|v.|recover a loss|追回损失
settlement|理赔和解|n.|claim settlement|索赔结算
exclude|排除|v.|exclude certain risks|排除特定风险
valid|有效的|adj.|valid coverage|有效保障`,
  },
  {
    id: "manufacturing",
    name: "生产与制造",
    words: `
manufacture|制造|v.|manufacture components|制造零部件
factory|工厂|n.|modern factory|现代化工厂
production|生产|n.|mass production|批量生产
assembly|装配|n.|assembly line|装配线
machinery|机械|n.|heavy machinery|重型机械
material|材料|n.|raw material|原材料
component|零部件|n.|electronic component|电子元件
process|流程|n.|production process|生产流程
output|产量|n.|daily output|日产量
capacity|产能|n.|production capacity|生产能力
quality|质量|n.|quality control|质量控制
inspect|检查|v.|inspect the goods|检查货物
defect|缺陷|n.|minor defect|轻微缺陷
standard|标准|n.|industry standard|行业标准
automate|自动化|v.|automate a process|使流程自动化
technician|技术员|n.|maintenance technician|维修技术员
shift|轮班|n.|night shift|夜班
batch|批次|n.|production batch|生产批次
package|包装|v.|package the goods|包装货物
durable|耐用的|adj.|durable material|耐用材料`,
  },
  {
    id: "safety",
    name: "安全与规范",
    words: `
safety|安全|n.|workplace safety|工作场所安全
hazard|危险源|n.|safety hazard|安全隐患
precaution|预防措施|n.|safety precaution|安全预防措施
emergency|紧急情况|n.|emergency exit|紧急出口
evacuation|疏散|n.|evacuation plan|疏散计划
injury|伤害|n.|serious injury|严重伤害
protective|防护的|adj.|protective clothing|防护服
secure|使安全；固定|v.|secure the area|保护区域
warning|警告|n.|warning sign|警告标志
regulation|规章|n.|safety regulation|安全规章
procedure|程序|n.|emergency procedure|应急程序
fire|火灾|n.|fire prevention|防火
alarm|警报|n.|fire alarm|火灾警报
first-aid|急救|n.|first-aid kit|急救箱
prevent|防止|v.|prevent an injury|防止受伤
dangerous|危险的|adj.|dangerous substance|危险物质
handle|处理；操作|v.|handle chemicals|处理化学品
report|报告|v.|report a hazard|报告隐患
drill|演习|n.|emergency drill|应急演习
caution|谨慎；警示|n.|use caution|保持谨慎`,
  },
  {
    id: "logistics",
    name: "物流与运输",
    words: `
shipment|货物；装运|n.|international shipment|国际货运
delivery|递送|n.|same-day delivery|当日送达
cargo|货物|n.|air cargo|航空货运
freight|货运|n.|freight charge|货运费用
warehouse|仓库|n.|distribution warehouse|配送仓库
inventory|库存|n.|inventory level|库存水平
parcel|包裹|n.|small parcel|小包裹
carrier|承运人|n.|shipping carrier|运输承运商
route|路线|n.|delivery route|配送路线
destination|目的地|n.|final destination|最终目的地
dispatch|派送；发运|v.|dispatch an order|发出订单
track|追踪|v.|track a package|追踪包裹
load|装载|v.|load a truck|装载卡车
unload|卸货|v.|unload the cargo|卸下货物
customs|海关|n.|customs clearance|清关
import|进口|v.|import equipment|进口设备
export|出口|v.|export products|出口产品
container|集装箱|n.|shipping container|运输集装箱
arrive|到达|v.|arrive on time|准时到达
transit|运输途中|n.|in transit|运输途中`,
  },
  {
    id: "stores",
    name: "零售与库存",
    words: `
shelf|货架|n.|store shelf|商店货架
item|商品；项目|n.|sale item|促销商品
barcode|条形码|n.|scan a barcode|扫描条形码
cashier|收银员|n.|store cashier|商店收银员
checkout|结账处|n.|checkout counter|结账柜台
outlet|门店|n.|retail outlet|零售门店
store|商店|n.|department store|百货商店
replenish|补充|v.|replenish stock|补充库存
aisle|过道|n.|shopping aisle|购物通道
label|标签|n.|price label|价格标签
price|价格|n.|regular price|正常价格
stockroom|储藏室|n.|store stockroom|门店库房
assortment|品种；组合|n.|wide assortment|丰富品种
seasonal|季节性的|adj.|seasonal goods|季节性商品
clearance|清仓|n.|clearance sale|清仓促销
goods|商品|n.|consumer goods|消费品
restock|重新进货|v.|restock the shelves|给货架补货
shopper|购物者|n.|online shopper|网购者
counter|柜台|n.|service counter|服务柜台
rack|陈列架|n.|clothing rack|服装陈列架`,
  },
  {
    id: "real-estate",
    name: "地产与办公场所",
    words: `
property|房产|n.|commercial property|商业地产
rent|租金；租赁|n.|monthly rent|月租金
lease|租约|n.|office lease|办公室租约
tenant|租户|n.|long-term tenant|长期租户
landlord|房东|n.|property landlord|房产业主
premises|经营场所|n.|business premises|营业场所
location|地点|n.|central location|中心位置
floor|楼层|n.|top floor|顶层
space|空间|n.|office space|办公空间
occupy|占用；入驻|v.|occupy the building|入驻大楼
renovate|翻新|v.|renovate the lobby|翻新大堂
relocate|搬迁|v.|relocate the office|搬迁办公室
building|建筑物|n.|office building|办公楼
commercial|商业的|adj.|commercial district|商业区
residential|住宅的|adj.|residential area|住宅区
neighborhood|街区|n.|quiet neighborhood|安静街区
nearby|附近的|adj.|nearby station|附近车站
spacious|宽敞的|adj.|spacious room|宽敞房间
accessible|交通便利的；无障碍的|adj.|easily accessible|交通便利的
occupancy|入住率；使用率|n.|high occupancy|高入住率`,
  },
  {
    id: "construction",
    name: "建设与维护",
    words: `
construction|施工|n.|construction project|建设项目
architect|建筑师|n.|lead architect|首席建筑师
contractor|承包商|n.|general contractor|总承包商
blueprint|蓝图|n.|building blueprint|建筑蓝图
site|工地；地点|n.|construction site|施工现场
permit|许可证|n.|building permit|建筑许可
foundation|地基；基础|n.|concrete foundation|混凝土地基
structural|结构的|adj.|structural design|结构设计
construct|建造|v.|construct a bridge|建造桥梁
design|设计|v.|design a workspace|设计工作空间
surveyor|测量师|n.|land surveyor|土地测量师
demolish|拆除|v.|demolish a wall|拆除墙体
renovation|翻修|n.|major renovation|大型翻修
plumbing|管道系统|n.|plumbing system|管道系统
electrical|电气的|adj.|electrical wiring|电气布线
roof|屋顶|n.|repair the roof|修理屋顶
concrete|混凝土|n.|reinforced concrete|钢筋混凝土
labor|劳动力|n.|skilled labor|熟练劳动力
completion|完工|n.|project completion|项目完工
scaffolding|脚手架|n.|steel scaffolding|钢制脚手架`,
  },
  {
    id: "travel",
    name: "出差与交通",
    words: `
travel|旅行；出差|n.|business travel|商务出行
trip|旅行|n.|business trip|商务旅行
passenger|乘客|n.|airline passenger|航空乘客
ticket|票|n.|round-trip ticket|往返票
fare|票价|n.|airfare|航空票价
departure|出发|n.|departure time|出发时间
arrival|到达|n.|arrival gate|到达口
itinerary|行程单|n.|travel itinerary|旅行行程
reservation|预订|n.|flight reservation|航班预订
board|登上|v.|board the plane|登机
luggage|行李|n.|carry-on luggage|随身行李
baggage|行李|n.|baggage claim|行李提取
flight|航班|n.|direct flight|直飞航班
airport|机场|n.|international airport|国际机场
train|火车|n.|express train|特快列车
platform|站台|n.|train platform|火车站台
commute|通勤|v.|commute by train|乘火车通勤
vehicle|车辆|n.|company vehicle|公司车辆
traffic|交通|n.|heavy traffic|拥堵交通
terminal|航站楼；终点站|n.|airport terminal|机场航站楼`,
  },
  {
    id: "hotels",
    name: "酒店与住宿",
    words: `
hotel|酒店|n.|business hotel|商务酒店
accommodation|住宿|n.|overnight accommodation|过夜住宿
room|房间|n.|guest room|客房
guest|客人|n.|hotel guest|酒店客人
lobby|大堂|n.|hotel lobby|酒店大堂
reception|接待处|n.|reception area|接待区
check-in|登记入住|n.|early check-in|提前入住
check-out|退房|n.|late check-out|延迟退房
suite|套房|n.|executive suite|行政套房
housekeeping|客房服务|n.|housekeeping service|客房清洁服务
concierge|礼宾员|n.|hotel concierge|酒店礼宾员
amenity|便利设施|n.|hotel amenity|酒店设施
complimentary|免费的|adj.|complimentary breakfast|免费早餐
booking|预订|n.|online booking|在线预订
stay|住宿|n.|three-night stay|住三晚
hospitality|酒店服务；好客|n.|hospitality industry|酒店业
keycard|房卡|n.|room keycard|客房门卡
bellhop|行李员|n.|hotel bellhop|酒店行李员
minibar|迷你吧|n.|in-room minibar|客房迷你吧
double|双人间|n.|double room|双人房`,
  },
  {
    id: "dining",
    name: "餐饮与宴会",
    words: `
restaurant|餐厅|n.|local restaurant|当地餐厅
menu|菜单|n.|dinner menu|晚餐菜单
dish|菜肴|n.|signature dish|招牌菜
beverage|饮料|n.|hot beverage|热饮
meal|一餐|n.|business meal|商务用餐
ingredient|原料|n.|fresh ingredient|新鲜食材
waiter|服务员|n.|restaurant waiter|餐厅服务员
chef|厨师|n.|head chef|主厨
serve|供应；服务|v.|serve lunch|供应午餐
catering|餐饮服务|n.|catering service|餐饮服务
banquet|宴会|n.|awards banquet|颁奖宴会
buffet|自助餐|n.|breakfast buffet|早餐自助餐
appetizer|开胃菜|n.|light appetizer|清淡开胃菜
entree|主菜|n.|main entree|主菜
dessert|甜点|n.|chocolate dessert|巧克力甜点
bill|账单|n.|restaurant bill|餐厅账单
tip|小费|n.|leave a tip|留下小费
dietary|饮食的|adj.|dietary requirement|饮食要求
delicious|美味的|adj.|delicious meal|美味餐点
recipe|食谱|n.|traditional recipe|传统食谱`,
  },
  {
    id: "events",
    name: "活动与会展",
    words: `
event|活动|n.|corporate event|企业活动
convention|大会|n.|annual convention|年度大会
seminar|研讨会|n.|training seminar|培训研讨会
exhibition|展览|n.|trade exhibition|贸易展览
venue|场地|n.|event venue|活动场地
registration|注册|n.|online registration|在线报名
speaker|演讲者|n.|guest speaker|嘉宾演讲者
attendee|出席者|n.|conference attendee|会议出席者
booth|展位|n.|exhibition booth|展览展位
session|场次；会议|n.|morning session|上午场次
admission|入场；门票|n.|free admission|免费入场
ceremony|仪式|n.|opening ceremony|开幕式
organize|组织|v.|organize a seminar|组织研讨会
host|主办|v.|host a conference|主办会议
gather|聚集|v.|gather in the hall|在大厅集合
mingle|交流|v.|mingle with guests|与来宾交流
keynote|主题演讲|n.|keynote speech|主题演讲
badge|证件；徽章|n.|name badge|姓名牌
expo|博览会|n.|technology expo|科技博览会
coordinator|协调员|n.|event coordinator|活动协调员`,
  },
  {
    id: "healthcare",
    name: "医疗与健康",
    words: `
clinic|诊所|n.|medical clinic|医疗诊所
hospital|医院|n.|local hospital|当地医院
patient|病人|n.|hospital patient|住院病人
doctor|医生|n.|family doctor|家庭医生
nurse|护士|n.|registered nurse|注册护士
treatment|治疗|n.|medical treatment|医疗治疗
medicine|药物|n.|prescription medicine|处方药
prescription|处方|n.|doctor's prescription|医生处方
symptom|症状|n.|common symptom|常见症状
examination|检查|n.|medical examination|体检
health|健康|n.|public health|公共健康
wellness|健康状况|n.|employee wellness|员工健康
medical|医疗的|adj.|medical record|医疗记录
diagnosis|诊断|n.|accurate diagnosis|准确诊断
therapy|治疗法|n.|physical therapy|物理治疗
pharmacy|药房|n.|local pharmacy|当地药房
checkup|体检|n.|annual checkup|年度体检
dosage|剂量|n.|recommended dosage|建议剂量
consultation|会诊；咨询|n.|medical consultation|医疗咨询
specialist|专科医生|n.|medical specialist|医学专家`,
  },
  {
    id: "technology",
    name: "技术与通信",
    words: `
technology|技术|n.|digital technology|数字技术
software|软件|n.|business software|商务软件
hardware|硬件|n.|computer hardware|电脑硬件
network|网络|n.|secure network|安全网络
database|数据库|n.|customer database|客户数据库
system|系统|n.|operating system|操作系统
update|更新|v.|update the system|更新系统
upgrade|升级|v.|upgrade the server|升级服务器
download|下载|v.|download a file|下载文件
upload|上传|v.|upload a document|上传文件
password|密码|n.|strong password|强密码
security|安全性|n.|data security|数据安全
device|设备|n.|mobile device|移动设备
application|应用程序|n.|mobile application|移动应用
connection|连接|n.|internet connection|网络连接
online|在线的|adj.|online platform|在线平台
digital|数字化的|adj.|digital service|数字化服务
server|服务器|n.|remote server|远程服务器
backup|备份|n.|data backup|数据备份
wireless|无线的|adj.|wireless network|无线网络`,
  },
  {
    id: "research",
    name: "研发与创新",
    words: `
research|研究|n.|market research|市场研究
development|开发|n.|product development|产品开发
experiment|实验|n.|controlled experiment|对照实验
analysis|分析|n.|data analysis|数据分析
data|数据|n.|reliable data|可靠数据
result|结果|n.|research result|研究结果
innovation|创新|n.|technical innovation|技术创新
patent|专利|n.|file a patent|申请专利
prototype|原型|n.|working prototype|可用原型
laboratory|实验室|n.|research laboratory|研究实验室
discover|发现|v.|discover a pattern|发现规律
test|测试|v.|test a prototype|测试原型
measure|测量|v.|measure performance|测量性能
method|方法|n.|research method|研究方法
evaluate|评估|v.|evaluate the evidence|评估证据
theory|理论|n.|scientific theory|科学理论
evidence|证据|n.|strong evidence|有力证据
conduct|开展|v.|conduct a study|开展研究
scientific|科学的|adj.|scientific approach|科学方法
refine|改进|v.|refine the design|改进设计`,
  },
  {
    id: "legal",
    name: "法律与合规",
    words: `
legal|法律的|adj.|legal advice|法律建议
law|法律|n.|labor law|劳动法
attorney|律师|n.|corporate attorney|公司律师
lawsuit|诉讼|n.|file a lawsuit|提起诉讼
court|法院|n.|district court|地区法院
permission|许可|n.|written permission|书面许可
license|许可证|n.|business license|营业执照
confidential|保密的|adj.|confidential information|机密信息
privacy|隐私|n.|privacy protection|隐私保护
disclose|披露|v.|disclose information|披露信息
violation|违规行为|n.|policy violation|违反规定
penalty|处罚|n.|financial penalty|经济处罚
require|要求|v.|require approval|要求批准
prohibit|禁止|v.|prohibit smoking|禁止吸烟
jurisdiction|司法管辖区|n.|local jurisdiction|当地司法管辖区
counsel|法律顾问|n.|legal counsel|法律顾问
enforce|执行|v.|enforce a rule|执行规定
consent|同意|n.|written consent|书面同意
statute|法规|n.|federal statute|联邦法规
copyright|版权|n.|copyright law|版权法`,
  },
  {
    id: "environment",
    name: "环境与能源",
    words: `
environment|环境|n.|natural environment|自然环境
energy|能源|n.|renewable energy|可再生能源
recycle|回收利用|v.|recycle paper|回收纸张
waste|废弃物|n.|industrial waste|工业废弃物
pollution|污染|n.|air pollution|空气污染
sustainable|可持续的|adj.|sustainable business|可持续经营
renewable|可再生的|adj.|renewable source|可再生来源
electricity|电力|n.|electricity consumption|用电量
conserve|节约|v.|conserve energy|节约能源
emission|排放|n.|carbon emission|碳排放
fuel|燃料|n.|fuel cost|燃料成本
solar|太阳能的|adj.|solar power|太阳能
reduce|减少|v.|reduce waste|减少废弃物
green|环保的|adj.|green technology|绿色技术
resource|资源|n.|natural resource|自然资源
climate|气候|n.|climate policy|气候政策
environmental|环境的|adj.|environmental impact|环境影响
consumption|消耗量|n.|energy consumption|能源消耗
disposal|处置|n.|waste disposal|废物处置
conservation|保护；节约|n.|energy conservation|节能`,
  },
  {
    id: "business",
    name: "综合商务",
    words: `
business|商业；业务|n.|international business|国际业务
company|公司|n.|private company|私营公司
organization|组织|n.|global organization|全球组织
department|部门|n.|sales department|销售部门
manager|经理|n.|regional manager|区域经理
employee|员工|n.|full-time employee|全职员工
colleague|同事|n.|former colleague|前同事
partner|合作伙伴|n.|business partner|商业伙伴
industry|行业|n.|service industry|服务行业
opportunity|机会|n.|business opportunity|商业机会
challenge|挑战|n.|major challenge|重大挑战
success|成功|n.|business success|商业成功
goal|目标|n.|long-term goal|长期目标
plan|计划|n.|strategic plan|战略计划
decision|决定|n.|management decision|管理决定
responsibility|职责|n.|job responsibility|工作职责
operation|运营|n.|daily operation|日常运营
growth|增长|n.|steady growth|稳定增长
change|变化；改变|n.|organizational change|组织变革
enterprise|企业|n.|private enterprise|私营企业`,
  },
];

const phoneticOverrides = {
  agenda: "/əˈdʒendə/", stationery: "/ˈsteɪʃəneri/", equipment: "/ɪˈkwɪpmənt/",
  maintenance: "/ˈmeɪntənəns/", convenient: "/kənˈviːniənt/", facility: "/fəˈsɪləti/",
  conference: "/ˈkɑːnfərəns/", participant: "/pɑːrˈtɪsɪpənt/", presentation: "/ˌprezənˈteɪʃən/",
  proposal: "/prəˈpoʊzəl/", objective: "/əbˈdʒektɪv/", consensus: "/kənˈsensəs/",
  schedule: "/ˈskedʒuːl/", appointment: "/əˈpɔɪntmənt/", deadline: "/ˈdedlaɪn/",
  duration: "/duˈreɪʃən/", temporary: "/ˈtempəreri/", flexible: "/ˈfleksəbəl/",
  correspondence: "/ˌkɔːrəˈspɑːndəns/", recipient: "/rɪˈsɪpiənt/", inquiry: "/ɪnˈkwaɪəri/",
  announcement: "/əˈnaʊnsmənt/", sincerely: "/sɪnˈsɪrli/", subscribe: "/səbˈskraɪb/",
  applicant: "/ˈæplɪkənt/", candidate: "/ˈkændɪdeɪt/", vacancy: "/ˈveɪkənsi/",
  qualification: "/ˌkwɑːləfɪˈkeɪʃən/", resume: "/ˈrezəmeɪ/", orientation: "/ˌɔːriənˈteɪʃən/",
  performance: "/pərˈfɔːrməns/", evaluation: "/ɪˌvæljuˈeɪʃən/", achievement: "/əˈtʃiːvmənt/",
  productive: "/prəˈdʌktɪv/", efficient: "/ɪˈfɪʃənt/", professional: "/prəˈfeʃənəl/",
  salary: "/ˈsæləri/", payroll: "/ˈpeɪroʊl/", commission: "/kəˈmɪʃən/",
  compensation: "/ˌkɑːmpənˈseɪʃən/", reimburse: "/ˌriːɪmˈbɜːrs/", incentive: "/ɪnˈsentɪv/",
  revenue: "/ˈrevənuː/", quotation: "/kwoʊˈteɪʃən/", invoice: "/ˈɪnvɔɪs/",
  transaction: "/trænˈzækʃən/", negotiate: "/nɪˈɡoʊʃieɪt/", merchandise: "/ˈmɜːrtʃəndaɪs/",
  advertisement: "/ˌædvərˈtaɪzmənt/", consumer: "/kənˈsuːmər/", competitor: "/kəmˈpetɪtər/",
  brochure: "/broʊˈʃʊr/", catalog: "/ˈkætəlɔːɡ/", loyalty: "/ˈlɔɪəlti/",
  complaint: "/kəmˈpleɪnt/", warranty: "/ˈwɔːrənti/", satisfaction: "/ˌsætɪsˈfækʃən/",
  courteous: "/ˈkɜːrtiəs/", defective: "/dɪˈfektɪv/", inconvenience: "/ˌɪnkənˈviːniəns/",
  supplier: "/səˈplaɪər/", procurement: "/prəˈkjʊrmənt/", obligation: "/ˌɑːbləˈɡeɪʃən/",
  authorize: "/ˈɔːθəraɪz/", specification: "/ˌspesəfɪˈkeɪʃən/", installment: "/ɪnˈstɔːlmənt/",
  budget: "/ˈbʌdʒɪt/", expenditure: "/ɪkˈspendɪtʃər/", liability: "/ˌlaɪəˈbɪləti/",
  accountant: "/əˈkaʊntənt/", quarterly: "/ˈkwɔːrtərli/", allocate: "/ˈæləkeɪt/",
  currency: "/ˈkɜːrənsi/", investment: "/ɪnˈvestmənt/", shareholder: "/ˈʃerhoʊldər/",
  dividend: "/ˈdɪvɪdend/", portfolio: "/pɔːrtˈfoʊlioʊ/", mortgage: "/ˈmɔːrɡɪdʒ/",
  coverage: "/ˈkʌvərɪdʒ/", premium: "/ˈpriːmiəm/", beneficiary: "/ˌbenəˈfɪʃieri/",
  uncertainty: "/ʌnˈsɜːrtənti/", settlement: "/ˈsetəlmənt/", exposure: "/ɪkˈspoʊʒər/",
  manufacture: "/ˌmænjəˈfæktʃər/", machinery: "/məˈʃiːnəri/", component: "/kəmˈpoʊnənt/",
  capacity: "/kəˈpæsəti/", technician: "/tekˈnɪʃən/", durable: "/ˈdʊrəbəl/",
  precaution: "/prɪˈkɔːʃən/", emergency: "/ɪˈmɜːrdʒənsi/", evacuation: "/ɪˌvækjuˈeɪʃən/",
  protective: "/prəˈtektɪv/", regulation: "/ˌreɡjuˈleɪʃən/", procedure: "/prəˈsiːdʒər/",
  shipment: "/ˈʃɪpmənt/", delivery: "/dɪˈlɪvəri/", warehouse: "/ˈwerhaʊs/",
  inventory: "/ˈɪnvəntɔːri/", destination: "/ˌdestəˈneɪʃən/", customs: "/ˈkʌstəmz/",
  assortment: "/əˈsɔːrtmənt/", seasonal: "/ˈsiːzənəl/", clearance: "/ˈklɪrəns/",
  replenish: "/rɪˈplenɪʃ/", merchandise: "/ˈmɜːrtʃəndaɪs/", shopper: "/ˈʃɑːpər/",
  property: "/ˈprɑːpərti/", premises: "/ˈpremɪsɪz/", renovate: "/ˈrenəveɪt/",
  relocate: "/ˌriːˈloʊkeɪt/", residential: "/ˌrezɪˈdenʃəl/", accessible: "/əkˈsesəbəl/",
  construction: "/kənˈstrʌkʃən/", architect: "/ˈɑːrkətekt/", contractor: "/kənˈtræktər/",
  blueprint: "/ˈbluːprɪnt/", structural: "/ˈstrʌktʃərəl/", renovation: "/ˌrenəˈveɪʃən/",
  passenger: "/ˈpæsɪndʒər/", departure: "/dɪˈpɑːrtʃər/", itinerary: "/aɪˈtɪnəreri/",
  reservation: "/ˌrezərˈveɪʃən/", luggage: "/ˈlʌɡɪdʒ/", terminal: "/ˈtɜːrmɪnəl/",
  accommodation: "/əˌkɑːməˈdeɪʃən/", reception: "/rɪˈsepʃən/", concierge: "/ˌkɑːnsiˈerʒ/",
  amenity: "/əˈmenəti/", complimentary: "/ˌkɑːmpləˈmentəri/", hospitality: "/ˌhɑːspɪˈtæləti/",
  restaurant: "/ˈrestərɑːnt/", beverage: "/ˈbevərɪdʒ/", ingredient: "/ɪnˈɡriːdiənt/",
  catering: "/ˈkeɪtərɪŋ/", appetizer: "/ˈæpətaɪzər/", dietary: "/ˈdaɪəteri/",
  convention: "/kənˈvenʃən/", exhibition: "/ˌeksəˈbɪʃən/", registration: "/ˌredʒɪˈstreɪʃən/",
  attendee: "/əˌtenˈdiː/", admission: "/ədˈmɪʃən/", coordinator: "/koʊˈɔːrdəneɪtər/",
  clinic: "/ˈklɪnɪk/", patient: "/ˈpeɪʃənt/", treatment: "/ˈtriːtmənt/",
  prescription: "/prɪˈskrɪpʃən/", examination: "/ɪɡˌzæməˈneɪʃən/", diagnosis: "/ˌdaɪəɡˈnoʊsɪs/",
  technology: "/tekˈnɑːlədʒi/", software: "/ˈsɔːftwer/", database: "/ˈdeɪtəbeɪs/",
  application: "/ˌæplɪˈkeɪʃən/", connection: "/kəˈnekʃən/", wireless: "/ˈwaɪərləs/",
  research: "/rɪˈsɜːrtʃ/", development: "/dɪˈveləpmənt/", experiment: "/ɪkˈsperəmənt/",
  analysis: "/əˈnæləsɪs/", innovation: "/ˌɪnəˈveɪʃən/", prototype: "/ˈproʊtətaɪp/",
  attorney: "/əˈtɜːrni/", lawsuit: "/ˈlɔːsuːt/", confidential: "/ˌkɑːnfɪˈdenʃəl/",
  violation: "/ˌvaɪəˈleɪʃən/", jurisdiction: "/ˌdʒʊrɪsˈdɪkʃən/", copyright: "/ˈkɑːpiraɪt/",
  environment: "/ɪnˈvaɪrənmənt/", sustainable: "/səˈsteɪnəbəl/", renewable: "/rɪˈnuːəbəl/",
  electricity: "/ɪˌlekˈtrɪsəti/", emission: "/ɪˈmɪʃən/", conservation: "/ˌkɑːnsərˈveɪʃən/",
  organization: "/ˌɔːrɡənəˈzeɪʃən/", department: "/dɪˈpɑːrtmənt/", opportunity: "/ˌɑːpərˈtuːnəti/",
  responsibility: "/rɪˌspɑːnsəˈbɪləti/", enterprise: "/ˈentərpraɪz/", colleague: "/ˈkɑːliːɡ/",
};

function fallbackPhonetic(word) {
  const rough = word
    .toLowerCase()
    .replace(/tion$/, "ʃən")
    .replace(/sion$/, "ʒən")
    .replace(/ph/g, "f")
    .replace(/th/g, "θ")
    .replace(/ch/g, "tʃ")
    .replace(/sh/g, "ʃ")
    .replace(/ee/g, "iː")
    .replace(/oo/g, "uː")
    .replace(/igh/g, "aɪ")
    .replace(/er$/, "ər")
    .replace(/y$/, "i");
  return `/${rough}/`;
}

function makeExample(pos, collocation, meaning) {
  if (pos.startsWith("v")) {
    return {
      en: `The team will ${collocation} before the business deadline.`,
      zh: `团队将在业务截止日期前完成与“${meaning}”有关的工作。`,
    };
  }
  if (pos.startsWith("adj")) {
    return {
      en: `The client described the new option as ${collocation}.`,
      zh: `客户用“${meaning}”来描述这个新方案。`,
    };
  }
  if (pos.startsWith("adv")) {
    return {
      en: `The customer request was handled ${collocation}.`,
      zh: `客户的请求得到了“${meaning}”的处理。`,
    };
  }
  return {
    en: `The latest report highlights the importance of ${collocation}.`,
    zh: `最新报告重点说明了“${meaning}”相关事项的重要性。`,
  };
}

export const topics = topicSeeds.map(({ id, name }) => ({ id, name }));

export const vocabulary = topicSeeds.flatMap((topic, topicIndex) =>
  topic.words
    .trim()
    .split("\n")
    .map((line, wordIndex) => {
      const [word, meaning, pos, collocation, collocationZh] = line.split("|");
      const rank = topicIndex * 20 + wordIndex + 1;
      const example = makeExample(pos, collocation, meaning);
      return {
        id: `${topic.id}-${String(wordIndex + 1).padStart(2, "0")}`,
        rank,
        word,
        phonetic: phoneticOverrides[word] ?? fallbackPhonetic(word),
        senses: [{ pos, meaningZh: meaning }],
        topic: topic.id,
        topicName: topic.name,
        tier: rank <= 200 ? "foundation" : rank <= 500 ? "core" : "stretch",
        collocations: [{ en: collocation, zh: collocationZh }],
        exampleEn: example.en,
        exampleZh: example.zh,
      };
    }),
);

export const tierLabels = {
  foundation: "基础",
  core: "核心",
  stretch: "进阶",
};
