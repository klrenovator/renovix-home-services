import { startingPrice } from "@/data/pricing/price-claim";
import type { ServiceTranslation } from "../types";

export const translation: ServiceTranslation = {
  name: "水管工程",
  title: "Renovix Home Services | 吉隆坡与雪兰莪水管工程",
  metaDescription:
    "吉隆坡与雪兰莪水喉与水管服务：漏水维修、管路安装与更换、洗手盆、马桶、水龙头、热水器与地漏工程。免费报价。",
  h1: "吉隆坡与雪兰莪水管工程",
  intro: [
    "水的问题很少会一直只是小问题。水龙头滴水会推高水费，墙内漏水会毁掉批荡与漆面，排水堵塞一天之内就能让浴室或厨房停摆。",
    "Renovix 为吉隆坡、雪兰莪与巴生谷的住宅与小型商业空间提供水管服务——从漏水维修、洁具更换，到[装修工程](/services/general-renovation)中的整套管路施工。若漏水已经破坏了饰面，我们会同时安排[防水](/services/waterproofing)与[瓷砖](/services/tiling)工程。",
  ],
  overviewTitle: "维修、安装与装修水管工程",
  overviewIntro: "好的水管工程，从找到真正的漏水点开始，而不是补一补湿的地方。",
  overviewParagraphs: [
    "维修方面，我们会追查水究竟从哪里来。天花或墙面的潮斑往往离真正的源头很远，所以在决定是否开墙之前，我们会先检查洁具、接头与管路走向。",
    "安装方面，管路会以正确的坡度与固定方式敷设，接头逐一测试，洗手盆、马桶、水龙头与热水器等洁具安装到位。完工后系统会再测试一次，才封闭或铺砖。",
  ],
  highlights: [
    { title: "漏水维修与检测", description: "在开墙或开地之前，先追查漏水源头。" },
    { title: "管路安装与更换", description: "新管路、旧管更换与暗管工程。" },
    { title: "洁具安装", description: "洗手盆、面盆、马桶、水龙头、花洒与热水器。" },
    { title: "装修水管工程", description: "与瓷砖、防水及饰面工序统一安排的水管施工。" },
  ],
  subServicesIntro: "以下水管工程可单独安排，也可在同一次上门中一并完成。",
  subServices: [
    { name: "管路安装", description: "为浴室、厨房与增建区域敷设新管路。" },
    { name: "管路更换", description: "以合适材料更换老旧或渗漏的管道。" },
    { name: "漏水维修", description: "找出并修复管道与接头的渗漏。" },
    { name: "洗涤槽安装", description: "厨房洗涤槽安装，接管与存水弯到位。" },
    { name: "面盆安装", description: "浴室面盆安装，接口不渗不漏。" },
    { name: "马桶安装", description: "马桶安装，底座密封确实。" },
    { name: "马桶维修", description: "修复水箱渗漏、冲力不足与持续流水。" },
    { name: "水龙头安装", description: "安装新水龙头与混水阀并测试。" },
    { name: "花洒安装", description: "依高度与水压安装花洒组件。" },
    { name: "热水器安装", description: "热水器安装，进出水管接驳正确。" },
    { name: "地漏更换", description: "更换旧地漏，排水顺畅且无异味。" },
    { name: "排水管维修", description: "修复渗漏或堵塞的排水管。" },
    { name: "厨房水管工程", description: "厨房完整水管工程，含洗涤槽与洗衣机接口。" },
    { name: "浴室水管工程", description: "新装或升级的浴室水管工程。" },
    { name: "暗管工程", description: "管路埋入墙内，并预留检修位置。" },
  ],
  problemsTitle: "我们处理的水管问题",
  problemsIntro: "以下是我们最常接到的水管求助。",
  problems: [
    { title: "水龙头与混水阀滴水", description: "密封件或阀芯磨损造成持续滴水。" },
    { title: "管道渗漏", description: "接头松脱或管身开裂，把墙面与地面弄湿。" },
    { title: "马桶渗漏或不停流水", description: "水箱内的阀件无法完全关闭。" },
    { title: "排水缓慢或堵塞", description: "存水弯与排水管堵塞，影响排水。" },
    { title: "水压偏低", description: "管道堵塞、管径不足或个别洁具的问题。" },
    { title: "墙内与地下漏水", description: "只以潮斑形式显现的隐蔽漏水。" },
  ],
  propertyTypesIntro: "水管工程的做法，取决于建筑类型与原本的系统设计。",
  propertyTypes: [
    { label: "共管公寓", note: "单位内施工，特别留意渗漏到楼下的风险。" },
    { label: "组屋公寓", note: "单位内的维修与洁具更换。" },
    { label: "排屋", note: "排屋的室内水管与屋外管路工程。" },
    { label: "半独立式与独立式洋房", note: "浴室较多、系统更大的水管工程。" },
    { label: "店铺与办公室", note: "商业单位的茶水间与洗手间水管工程。" },
    { label: "装修项目", note: "在防水与铺砖之前按顺序完成的水管工程。" },
  ],
  processTitle: "我们的水管工程流程",
  processIntro: "先确认原因，才能一次修好。",
  processSteps: [
    { title: "定位问题", description: "检查相关洁具、接头与管路走向。" },
    { title: "评估与建议", description: "说明维修或更换的方案与费用。" },
    { title: "施工", description: "以最低干扰完成维修或安装。" },
    { title: "测试与交付", description: "测试系统是否渗漏，并清理施工范围。" },
  ],
  whyTitle: "为什么选择 Renovix 做水管工程",
  whyIntro: "正确的维修，来自正确的诊断。",
  whyChoose: [
    { title: "找出真正源头", description: "未确认水从哪来之前，不会草率补漏。" },
    { title: "配合装修工序", description: "水管与瓷砖、防水、天花统一安排。" },
    { title: "施工整齐", description: "管路走向有条理，接头保留可检修性。" },
    { title: "如实建议", description: "维修就够时，不建议整套更换。" },
    { title: "保护潮湿区域", description: "漏水后若防水已受损，我们会提醒处理。" },
    { title: "服务吉隆坡与雪兰莪", description: "服务范围涵盖吉隆坡、雪兰莪与巴生谷。" },
  ],
  areasNote: "水管服务覆盖吉隆坡、雪兰莪与巴生谷的住宅与小型商业空间。",
  faqs: [
    { question: "怎样找出隐蔽的漏水？", answer: "我们会先看潮湿的分布，再逐一关闭洁具，观察痕迹是否扩大。管路位置、水流方向与防水状况都能帮助缩小范围，之后才决定是否需要开孔检查。" },
    { question: "漏水的管道该修还是该换？", answer: "如果只是局部渗漏、管身状况良好，维修就足够。若管道老旧、锈蚀，或多处反复渗漏，更换该段管路更划算。" },
    { question: "水管工程一定要打墙吗？", answer: "不一定。有时可以改走明管或经由橱柜内部走线。若是暗管渗漏，通常需要开一小部分，我们会尽量把开口范围控制到最小。" },
    { question: "安装热水器包含哪些工作？", answer: "包括稳固的墙面固定、进出水管接驳、安全阀，以及与合适电气回路的配合。我们会在交付前测试运行。" },
    { question: "马桶为什么一直在流水？", answer: "通常是水箱内的进水阀或排水阀无法完全密封。更换这些配件即可，不必换整个马桶。" },
    { question: "共管公寓做水管工程需要批准吗？", answer: "涉及打墙或主管道的工程，多数管理层要求先申报或申请。单位内的小型维修一般不需要，但我们仍会依照您所在建筑的规定施工。" },
  ],

  materialsIntro:
    "我们使用适合马来西亚住宅与商业物业的标准水管材料。",
  materials: [
    {
      title: "PVC 与 ABS 水管",
      description:
        "住宅供水与排水最常用，价格实惠且抗腐蚀。",
    },
    {
      title: "铜与不锈钢配件",
      description:
        "用于讲究耐用与耐热的位置，例如热水器接驳。",
    },
    {
      title: "水龙头阀芯与阀门",
      description:
        "洗手盆、厨房与花洒使用的标准阀芯、角阀与截止阀。",
    },
    {
      title: "马桶配件",
      description:
        "常见马桶型号的进水阀、水塞、冲水阀与密封圈。",
    },
    {
      title: "地漏与密封胶",
      description:
        "更换地漏、玻璃胶与防水密封胶，防止异味与渗水。",
    },
  ],
  costFactorsIntro:
    "每一处漏水与安装的可达性与材料需求都不同，因此报价会有差异。",
  costFactors: [
    {
      title: "外露漏水 vs 暗藏漏水",
      description:
        "外露漏水维修较快；暗藏漏水需要检测、开孔与事后修复。",
    },
    {
      title: "水管材质",
      description:
        "PVC/ABS 更换较容易，铜管则需要焊接或压接配件。",
    },
    {
      title: "可达性",
      description:
        "公寓出入、狭窄天花、被包起的水管与高处作业都会增加工时。",
    },
    {
      title: "范围与严重程度",
      description:
        "单一接口与整段水管不同，也要看水损是否已扩散到墙身或地面。",
    },
    {
      title: "敲墙与修复",
      description:
        "墙内漏水需要敲墙、水泥批灰、防水与铺砖 — 这些另行报价。",
    },
    {
      title: "配件与洁具",
      description:
        "水龙头品牌、马桶型号、热水器类型，以及是否需要电力升级。",
    },
  ],
  duration: {
    intro: "多数外露水管维修一次上门即可完成；暗藏漏水与装修水管工程需时较长。",
    items: [
      { label: "上门与检查", value: "现场 30–60 分钟" },
      { label: "外露水管漏水", value: "1–3 小时" },
      { label: "水龙头 / 马桶配件", value: "30 分钟 – 2 小时" },
      { label: "疏通排水", value: "30 分钟 – 2 小时，高压疏通半天" },
      { label: "墙内暗管漏水", value: "半天至 1 天，含检测与批灰" },
      { label: "热水器安装", value: "1–3 小时，不含电力升级" },
    ],
    note: "公寓管理层批准、电梯预订与停水时段可能延长安排。",
  },
  includes: [
    "漏水追踪与诊断",
    "受影响管段的维修或更换",
    "按列明项目更换水龙头、马桶配件或地漏",
    "交付前进行通水与漏水测试",
    "工作范围的基本清理",
  ],
  excludes: [
    "整体敲砖与瓷砖复原（另行报价）",
    "未特别注明的防水层",
    "热水器机体本身与大型电力改线",
    "楼板暗漏所需的地面复原",
  ],
  includesTitle: "水管服务通常包含",
  excludesTitle: "可能另行报价的项目",
  answerFirst: [
    {
      question: "马来西亚水管维修费用是多少？",
      answer:
        `外露水管漏水维修每项从 ${startingPrice("plumbing-pipe-leak-visible")} 起，疏通排水及马桶每项从 ${startingPrice("plumbing-drain-unblock")} 起，更换水龙头每个从 ${startingPrice("plumbing-tap-replacement")} 起，墙内暗管漏水维修每项从 ${startingPrice("plumbing-hidden-leak")} 起。工作范围、材料、人工与费用以书面报价确认为准。`,
    },
    {
      question: "水管服务包含哪些内容？",
      answer:
        "包含漏水检测、水管安装或更换、水龙头与马桶配件维修或更换、洗涤槽、洗手盆、花洒与热水器安装、地漏更换及排水疏通，并在交付前进行通水测试。敲墙、铺砖与防水复原在需要时另行报价。",
    },
    {
      question: "什么情况该找水管师傅？",
      answer:
        "当您看到墙面潮斑、天花水渍、霉味、水费异常升高、水压变弱、水龙头持续滴水或马桶不停流水时就应处理。及早维修可避免水渗入墙身、地板与电力点位。",
    },
    {
      question: "暗管漏水一定要敲墙吗？",
      answer:
        "可接触的水管不需要 — 我们可更换该段或重新密封接口。墙内或楼板暗漏通常需要开一个小孔才能接触水管。我们会规划干扰最小的路线，并在需要时协调防水与铺砖复原。",
    },
  ],
};
