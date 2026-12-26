import { startingPrice } from "@/data/pricing/price-claim";
import type { ServiceTranslation } from "../types";

export const translation: ServiceTranslation = {
  name: "天花板与隔间工程",
  title: "Renovix Home Services | 吉隆坡与雪兰莪天花板与隔间工程",
  metaDescription:
    "吉隆坡与雪兰莪天花板与隔间服务：石膏天花、假天花、灯槽造型、房间与办公室隔间，以及天花板维修。免费报价。",
  h1: "吉隆坡与雪兰莪天花板与隔间工程",
  intro: [
    "天花板与隔间能很快改变一个空间的样貌与用途。新的天花可以藏起线路与冷气管、做出灯槽照明，或换掉已经下垂的旧板；隔间墙则能在不动砖砌工程的情况下把大空间分隔出来。",
    "Renovix 为吉隆坡、雪兰莪与巴生谷的住宅、办公室与店铺安装及维修石膏天花，并施作各类隔间。相关工程会与[电气工程](/services/electrical)的灯位配合，也会与[油漆工程](/services/painting)衔接收尾。",
  ],
  overviewTitle: "住宅与办公空间的天花板与隔间工程",
  overviewIntro: "龙骨够直、接缝处理得好，天花才不会一年就开裂。",
  overviewParagraphs: [
    "天花工程方面，我们先确定标高与灯具布局，架设水平笔直的轻钢龙骨，再依设计封上石膏板或做出造型。接缝以纸带与接缝膏处理，打磨平整后交给油漆。",
    "隔间工程方面，我们按确认的平面架设龙骨，并预留门位、插座与开关位置。两面封板后，需要私密性的房间还可以加入隔音棉。",
    "维修工程方面，我们会先查清成因——楼上漏水、受潮或吊点失效——避免新做的天花再次损坏。",
  ],
  highlights: [
    { title: "石膏天花板", description: "以水平笔直的龙骨安装石膏板天花。" },
    { title: "现代天花造型", description: "灯槽、L 型造型与包梁，营造更现代的层次。" },
    { title: "房间与办公室隔间", description: "以干式隔间分隔空间，另有玻璃隔间可选。" },
    { title: "维修与更换", description: "下垂、水渍或开裂的天花，能修则修，该换则换。" },
  ],
  subServicesIntro: "天花与隔间工程分为以下两类，可单独安排，也可一并施作。",
  subServiceGroups: [
    {
      label: "天花板工程",
      items: [
        { name: "石膏天花安装", description: "全新石膏天花，表面平整可直接上漆。" },
        { name: "石膏天花维修", description: "局部修复开裂、下垂或破损的部位。" },
        { name: "石膏天花更换", description: "拆除旧天花并重新安装。" },
        { name: "石膏板天花", description: "适用于住宅与办公室的石膏板天花。" },
        { name: "石膏板封板", description: "在水平笔直的龙骨上封上石膏板。" },
        { name: "吊顶天花", description: "可藏起水管与线路的吊顶。" },
        { name: "假天花", description: "降低标高并隐藏管线的假天花。" },
        { name: "现代天花设计", description: "带隐藏照明的层次造型天花。" },
        { name: "简约天花设计", description: "线条干净、不做多余装饰的收口。" },
        { name: "灯槽天花", description: "为灯带预留的天花凹槽造型。" },
        { name: "L 型灯盒天花", description: "沿天花边缘做出照明与造型线条。" },
        { name: "包梁天花", description: "把冷气管与结构梁包覆起来。" },
        { name: "天花线条", description: "天花与墙面交界处的线条收口。" },
        { name: "天花装饰", description: "依空间设计加入装饰元素。" },
        { name: "天花灯孔开孔", description: "为筒灯与其他灯具开孔。" },
        { name: "吊扇支撑点", description: "为吊扇预留支撑与开孔。" },
      ],
    },
    {
      label: "隔间工程",
      items: [
        { name: "石膏隔间", description: "施工快速的石膏板隔间墙。" },
        { name: "干式隔间", description: "无需砖砌与水泥的干式隔间。" },
        { name: "办公室隔间", description: "把办公空间分隔成房间或会议室。" },
        { name: "房间隔间", description: "把一个大空间分成两个独立区域。" },
        { name: "卧室隔间", description: "增设卧室或书房的隔间工程。" },
        { name: "客厅隔间", description: "把客厅与餐厅或工作区分开。" },
        { name: "店铺隔间", description: "把店面分隔成不同功能区域。" },
        { name: "商业隔间", description: "范围较大的商业空间隔间工程。" },
        { name: "玻璃隔间", description: "保留自然采光的玻璃隔间。" },
        { name: "半高隔间", description: "以半高墙做视觉上的空间区隔。" },
        { name: "到顶隔间", description: "封至天花的全高隔间，私密性更好。" },
        { name: "隔音隔间", description: "填入隔音材料，降低声音传递。" },
        { name: "隔间墙维修", description: "修复既有隔间的破损并收口。" },
        { name: "隔间拆除", description: "拆除旧隔间并修补地面与天花痕迹。" },
      ],
    },
  ],
  subServices: [],
  problemsTitle: "我们处理的天花板与隔间问题",
  problemsIntro: "天花板出事之前通常会先给信号。以下是我们最常遇到的情况。",
  problems: [
    { title: "天花下垂或鼓起", description: "石膏板吸水，或吊点开始失效。" },
    { title: "水渍与受潮痕迹", description: "楼上单位或屋顶漏水留下的痕迹，需要追查源头。" },
    { title: "接缝开裂", description: "板缝位置因结构移动或接缝处理不足而开裂。" },
    { title: "石膏脱落或松动", description: "开始掉落的天花部位，对住户构成危险。" },
    { title: "天花设计过时", description: "旧式天花限制了现代照明的搭配。" },
    { title: "空间需要分隔", description: "大空间需要多出一个房间或工作区。" },
  ],
  propertyTypesIntro: "天花高度与建筑规范，决定了哪些设计在实际上可行。",
  propertyTypes: [
    { label: "共管公寓", note: "单位内的天花与隔间工程，遵守管理层规范。" },
    { label: "排屋", note: "排屋的新天花、灯槽造型与隔间工程。" },
    { label: "半独立式与独立式洋房", note: "面积更大的天花工程与层次造型。" },
    { label: "办公室与店铺", note: "商业空间的办公隔间与吊顶天花。" },
    { label: "组屋公寓", note: "单位内的小型天花工程与简易隔间。" },
    { label: "装修项目", note: "与电气及油漆工序统一安排的天花与隔间。" },
  ],
  processTitle: "我们的天花板与隔间流程",
  processIntro: "固定的施工顺序，成品才会平整笔直、可以直接上漆。",
  processSteps: [
    { title: "设计与放样", description: "先确认天花标高、灯位与隔间放样线。" },
    { title: "架设龙骨", description: "轻钢龙骨架设笔直，并做好锚固。" },
    { title: "封板", description: "封上石膏板，接缝贴带并批平。" },
    { title: "收口与衔接", description: "打磨、开灯孔，并交接给电气与油漆工序。" },
  ],
  whyTitle: "为什么选择 Renovix 做天花板与隔间工程",
  whyIntro: "整齐的天花工程，从一开始就需要与其他工种配合。",
  whyChoose: [
    { title: "工序协调", description: "封板前先规划好灯位、风扇与冷气位置。" },
    { title: "平整笔直", description: "龙骨调平，天花才不会波浪起伏。" },
    { title: "擅长维修", description: "能局部修复的部分，不会建议整片更换。" },
    { title: "设计建议", description: "依现有层高建议合适的天花造型。" },
    { title: "整体空间处理", description: "天花、隔间、电气与油漆作为一个整体安排。" },
    { title: "服务吉隆坡与雪兰莪", description: "服务范围涵盖吉隆坡、雪兰莪与巴生谷。" },
  ],
  areasNote: "天花板与隔间服务覆盖吉隆坡、雪兰莪与巴生谷的住宅与商业空间。",
  faqs: [
    { question: "石膏板天花与现场批做的石膏天花有什么分别？", answer: "石膏板天花使用预制板材安装在龙骨上，施工快、表面整齐；现场批做的石膏天花可塑性更好，适合弧形与特殊造型。两者都能上漆，也都能做灯槽。" },
    { question: "天花可以维修而不整片更换吗？", answer: "可以，前提是损坏范围局部、龙骨仍然稳固。我们会切除受损部位、换新并接缝处理。若大面积板材已经吸水，整体更换长远来看更划算。" },
    { question: "现有天花可以加灯吗？", answer: "可以。可以在现有天花开筒灯孔，并从天花上方走线。我们会与电气工序配合，让收口保持整齐。" },
    { question: "做假天花需要多高的层高？", answer: "假天花会依设计与需要隐藏的管线降低数寸。我们会先量测现有层高，再建议不会让空间显得压抑的做法。" },
    { question: "隔间墙是承重墙吗？", answer: "我们施作的干式隔间不是承重墙，只用于分隔空间。如果您想拆除既有墙体，必须先检查，因为部分墙体属于结构墙。" },
    { question: "隔间墙的隔音效果如何？", answer: "普通隔间只能降低部分声音。若需要更好的私密性，可以在龙骨内填入隔音材料并使用双层板，能明显降低噪音，但无法完全隔绝。" },
  ],

  materialsIntro:
    "天花使用 9mm 石膏板，间隔墙使用双面 12mm 石膏板配金属骨架，另有防潮与隔音选项。",
  materials: [
    {
      title: "9mm 石膏板",
      description:
        "平面石膏天花的标准用料，饰面平滑，可遮蔽电线与冷气风管。",
    },
    {
      title: "12mm 石膏板",
      description:
        "间隔墙双面使用，分隔空间更牢固。",
    },
    {
      title: "金属立柱与轨道",
      description:
        "天花与间隔墙结构使用的镀锌金属骨架。",
    },
    {
      title: "线条与灯槽",
      description:
        "装饰线条和 L 型灯槽可纳入设计讨论；请在报价中确认工作范围和材料。",
    },
    {
      title: "防潮石膏板",
      description:
        "防潮板可考虑用于适合的位置；请在报价中确认材料和用途。",
    },
    {
      title: "岩棉隔音棉",
      description:
        "隔音材料可能有助于减少声音传播；效果取决于整个间隔墙设计和安装。",
    },
  ],
  costFactorsIntro:
    "天花与间隔墙的费用取决于造型、高度、灯光整合与隔音需求。",
  costFactors: [
    {
      title: "天花造型",
      description:
        "平面、L 型、悬浮天花和装饰线条的施工要求不同。请在报价中确认设计与工作范围。",
    },
    {
      title: "间隔墙类型",
      description:
        "间隔墙材料和隔音要求会影响报价。请在开工前确认系统和范围。",
    },
    {
      title: "面积与高度",
      description:
        "面积、高度和施工通道会影响报价；请确认搭棚及人工需求。",
    },
    {
      title: "灯光与布线",
      description:
        "请在书面报价中确认灯具、电气工程及暗线。电气工作应由合资格人员进行。",
    },
    {
      title: "基面与出入",
      description:
        "拆除既有天花、公寓电梯、保护措施与施工时段限制。",
    },
    {
      title: "维修 vs 新做",
      description:
        "维修或更换取决于状况及评估结果。请在报价中确认范围及任何费用。",
    },
  ],
  duration: {
    intro: "天花与间隔墙比大型装修快，但接缝处理需要干燥时间。",
    items: [
      { label: "平面天花（300–500 平方英尺）", value: "2–4 天" },
      { label: "L 型灯槽", value: "含线条 3–5 天" },
      { label: "石膏板间隔墙（100–200 平方英尺）", value: "2–4 天" },
      { label: "天花维修（开裂／下垂）", value: "1–3 天" },
      { label: "含玻璃的办公室间隔", value: "视玻璃供货 5–10 天" },
      { label: "接缝与饰面处理", value: "上漆前干燥半天至 1 天" },
    ],
    note: "油漆通常在天花完成之后进行，不含在每平方英尺价内。灯位在天花骨架完成后安装。",
  },
  includes: [
    "指定范围的石膏板与金属骨架",
    "接缝、批灰至可上漆状态",
    "列明时提供 L 型灯槽骨架",
    "基本保护与清洁",
  ],
  excludes: [
    "油漆：请确认是否包含在报价内",
    "灯具与布线：请确认是否包含在报价内",
    "除非注明，超出标准的装饰线条",
    "石膏板以外的玻璃与饰面板",
  ],
  includesTitle: "天花与间隔墙工程通常包含",
  excludesTitle: "可能另行报价的项目",
  answerFirst: [
    {
      question: "马来西亚石膏天花多少钱？",
      answer:
        `平面石膏天花每平方英尺从 ${startingPrice("ceiling-flat")} 起，L 型天花每延尺从 ${startingPrice("ceiling-lbox")} 起，石膏板间隔墙每平方英尺从 ${startingPrice("partition-drywall")} 起，天花维修每项从 ${startingPrice("ceiling-repair")} 起。工作范围、材料、人工、灯具及其他费用以书面报价确认为准。`,
    },
    {
      question: "石膏天花安装包含什么？",
      answer:
        "平面天花包含指定范围的 9mm 石膏板、金属骨架、接缝与批灰至可上漆状态。不含油漆、灯位与超出标准的装饰线条。L 型灯槽包含灯槽骨架以供隐藏 LED 灯带，但不含灯带与布线。300–500 平方英尺约需 2–4 天。",
    },
    {
      question: "天花与间隔墙需要多久？",
      answer:
        "平面天花 300–500 平方英尺 2–4 天，L 型灯槽 3–5 天，石膏板间隔墙 100–200 平方英尺 2–4 天，天花维修 1–3 天。接缝需干燥后才能上漆。含玻璃的办公室间隔 5–10 天。公寓施工时段可能延长工期。",
    },
    {
      question: "石膏天花可以遮住电线和冷气管吗？",
      answer:
        "可以。平面石膏天花本来就是为了把杂乱的电线、冷气水管与风管藏在整齐的板面之后，营造干净现代的视觉效果。我们会在需要的位置预留检修口以便日后维护，并在做骨架时同步协调灯位。",
    },
  ],
};
