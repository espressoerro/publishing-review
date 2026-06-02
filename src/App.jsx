import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Baby,
  BookOpen,
  BrainCircuit,
  Building2,
  ChevronRight,
  Database,
  FileText,
  Globe2,
  Headphones,
  Layers3,
  Network,
  Scale,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Workflow,
} from "lucide-react";

const papers = [
  {
    id: "content-platform-service",
    number: "01",
    tag: "转型实践",
    colorDot: "🔴",
    title: "《“十五五”规划背景下的出版深度融合发展新力：“内容+平台+服务”模式》",
    shortTitle: "内容+平台+服务模式",
    authors: "王庆",
    icon: Layers3,
    accent: "bg-orange-500",
    soft: "bg-orange-50",
    border: "border-orange-200",
    oneLine: "以“内容+平台+服务”解释出版机构如何从知识传播走向价值创造。",
    object: "出版深度融合与“内容+平台+服务”模式实践",
    method: "案例分析 + 实践总结",
    keywords: ["十五五规划", "内容+平台+服务", "知识服务", "场景体验", "数智化升级"],
    summary:
      "这篇文章立足“十五五”时期文化建设任务和数字时代出版业转型背景，分析传统出版面临的流程滞后、形态单一、用户注意力分散、商业模式单一等困境，同时指出数字技术带来了内容形态多元、生产智能化、传播精准化和用户深度参与等机遇。文章以中原出版传媒集团等实践为案例，提出“内容+平台+服务”模式：内容层面强调图书与课程相互驱动，服务层面强调阅读与场景交替上升，平台层面强调资源汇聚、数据沉淀和生态连接。文章最终提出，出版业应通过课程体系建设、场景化文化体验、平台建设和数智化升级，实现从知识传播到价值创造的跃升。",
    structure: [
      ["问题背景", "传统出版存在流程滞后、内容形态单一、注意力分散和商业模式单一等问题。"],
      ["技术机遇", "数字技术带来内容多形态、生产智能化、传播精准化和用户深度参与。"],
      ["核心模式", "内容、平台、服务三者互相支撑：内容是基础，平台是枢纽，服务是价值延伸。"],
      ["实践路径", "通过课程体系、场景体验、平台建设和数智升级，推动出版价值跃升。"],
    ],
    takeaway: "这篇适合讲“转型”：出版不只是卖书，而是把图书延伸为课程、研学、文化体验和知识服务。",
    terms: [
      ["内容+平台+服务", "以内容为核心、平台为载体、服务为延伸的融合生态，是该文提出的核心模式。"],
      ["场景化服务", "围绕用户真实活动场景，提供沉浸式、可体验、可参与的服务，例如研学实践、书店研学和文旅打卡。"],
      ["先传后编/边传边编", "数字时代出版流程的新模式：先传播、收集反馈，再修改完善；或一边传播、一边修改、一边迭代。"],
      ["知识服务生态", "以用户为中心，以优质内容和数字平台为支撑，整合生产、传播、学习、体验、互动和数据反馈的开放系统。"],
      ["快速出版", "在不降低标准的前提下优化出版流程，满足成果快速传播和首发权竞争的需求。"],
    ],
  },
  {
    id: "ai-platform-practice",
    number: "02",
    tag: "机制建构",
    colorDot: "🔴",
    title: "《人工智能赋能数智出版的平台化实践》",
    shortTitle: "AI赋能数智出版平台化",
    authors: "刘玥、黄楚新、李一凡",
    icon: BrainCircuit,
    accent: "bg-violet-500",
    soft: "bg-violet-50",
    border: "border-violet-200",
    oneLine: "平台化不是技术叠加，而是出版组织方式的系统变革。",
    object: "人工智能如何推动数智出版走向平台化",
    method: "文献研究 + 理论分析",
    keywords: ["人工智能", "技术底座", "资源组织", "连接机制", "治理规则"],
    summary:
      "文章首先厘清“平台化”是什么，然后从技术底座、资源组织、连接机制、治理规则四个维度拆解平台化的结构，接着分析AI在供给侧、匹配侧、价值侧三个层面推动平台化，再揭示平台化的内在逻辑，包括平台先行、枢纽聚合、智能协同三个阶段，最后提出四条实现路径，包括数字基建、数字资源、连接机制、平台治理。",
    structure: [
      ["什么是平台化？", "概念界定：平台化区别于数字化和智能化，重点是组织方式变革。"],
      ["结构维度", "技术底座、资源组织、连接机制、治理规则共同构成平台化价值结构。"],
      ["AI如何推动？", "供给侧内容资源化，匹配侧智能分发，价值侧知识服务。"],
      ["如何演进？", "从平台先行到枢纽聚合，再到智能协同。"],
      ["怎么落地？", "数字基建、数字资源、连接机制、平台治理。"],
    ],
    takeaway: "这篇适合讲“机制”：平台化不是建个平台就完事，关键是内容能否资源化、关系能否连接、规则能否让生态持续运转。",
    terms: [
      ["平台化", "一种以规则接口、数据算法与生态治理为核心的价值创造与分配结构。"],
      ["技术底座", "平台运行的基础，包括数据治理、算力支撑和模型能力，支撑内容采集、调用与算法迭代。"],
      ["资源组织", "把内容通过标引、结构化变成可复用资产，而不是简单堆放在平台里。"],
      ["连接机制", "把人、内容、服务连接成循环，包括用户画像、推荐系统和数据反馈。"],
      ["内容资源化", "把内容从一次性成品转化为可以反复调用的数据单元。"],
      ["知识服务化", "从卖内容转向交付能力，例如检索、问答、推荐等持续服务。"],
      ["数字基建", "数据治理、算力支撑和中台化建设，是平台化落地的基础。"],
      ["语义计算", "让机器理解内容含义，包括语义解析、知识建模和标准标引。"],
      ["OCR / NLP", "OCR用于识别图片文字并转为文本；NLP用于让计算机理解、解释和生成人类语言。"],
    ],
  },
  {
    id: "amazon-ecosystem",
    number: "03",
    tag: "文化生产",
    colorDot: "🔵",
    title: "《文化生产的平台化重组：论亚马逊出版生态系统》",
    shortTitle: "亚马逊出版生态系统",
    authors: "肖剑、魏琳琳",
    icon: ShoppingCart,
    accent: "bg-blue-500",
    soft: "bg-blue-50",
    border: "border-blue-200",
    oneLine: "亚马逊通过算法、数据和生态闭环，把书籍与阅读转化为数据资产。",
    conclusion: "平台化使书籍从文化产品转变为兼具经济商品和数据资源双重属性的战略资产。",
    object: "亚马逊出版生态系统中的文化生产重组",
    method: "案例分析 + 理论分析 + 比较分析",
    keywords: ["平台资本主义", "数字圈地", "平台监控", "市场捕获", "数据资产"],
    summary:
      "这篇文章以亚马逊出版生态系统为研究对象，分析文化生产如何被平台化重组。文章认为，亚马逊出版生态系统体现了从“印刷资本主义”下的精英文化知识经济，向“平台资本主义”下的数据化知识经济的转型。文章从四个维度展开：文化实践的重新排序、数字圈地、平台监控和市场捕获。研究指出，亚马逊通过算法推荐、Kindle Unlimited、Goodreads、实体书店算法化分类、用户行为数据追踪等机制，将书籍和阅读活动转化为可计算、可垄断的数字资产。文章的核心结论是，平台化不仅改变文化生产方式，也重塑文化产业运作逻辑，使书籍从文化产品转变为兼具经济商品和数据资源双重属性的战略资产。",
    structure: [
      ["研究对象", "以亚马逊出版生态系统为案例，分析文化生产如何被平台化重组。"],
      ["理论转向", "从印刷资本主义下的精英文化知识经济，转向平台资本主义下的数据化知识经济。"],
      ["四个维度", "文化实践重新排序、数字圈地、平台监控、市场捕获。"],
      ["核心结论", "书籍和阅读活动被转化为可计算、可垄断的数据资产。"],
    ],
    takeaway: "这篇适合讲“权力与文化”：平台不仅卖书，还决定什么被看见、什么被推荐、什么被数据化。",
    terms: [
      ["数字平台", "以数据为核心驱动力，整合技术、资源和服务的综合性在线系统，也可作为新的市场基础设施介入交易。"],
      ["超级数字平台", "以互联网为载体、以数字技术为支撑，能从网络效应中获益并控制生态系统的强势平台。"],
      ["GA-FAM", "谷歌、亚马逊、脸书、苹果、微软五大平台企业的合称。"],
      ["数字圈地", "平台通过数据、接口、设备和生态闭环占有用户行为与文化资源，使其转化为平台资产。"],
      ["平台监控", "平台持续追踪阅读、搜索、评价、购买等行为，并将其转化为可分析、可变现的数据。"],
      ["市场捕获", "平台通过低价、会员体系、推荐机制和跨平台扩张不断扩大市场控制力。"],
      ["数字劳工", "在数字产品生产或消费过程中提供劳动的人，如内容创作者、社交平台用户、评论和转发者等。"],
    ],
  },
  {
    id: "audio-copyright",
    number: "04",
    tag: "法律责任",
    colorDot: "🟢",
    title: "《有声出版平台著作权间接侵权责任的认定及优化思路》",
    shortTitle: "有声平台间接侵权责任",
    authors: "杨昆",
    icon: Headphones,
    accent: "bg-emerald-500",
    soft: "bg-emerald-50",
    border: "border-emerald-200",
    oneLine: "有声出版平台是否担责，关键在身份认定、主观过错和合理注意义务。",
    object: "有声出版平台著作权间接侵权责任",
    method: "法律规范分析 + 案例分析 + 比较分析",
    keywords: ["间接侵权", "避风港规则", "通知—删除", "合理注意义务", "明知/应知"],
    summary:
      "这篇文章研究有声出版平台在用户上传侵权内容时的著作权间接侵权责任。文章首先区分有声出版平台的两种身份：网络内容服务提供者和网络技术服务提供者，并指出间接侵权责任仅适用于提供技术服务的平台。责任认定方面，文章强调应从主观过错、明知或应知、通知—删除义务、作品知名度、平台管控能力、平台参与行为、主播影响力等因素综合判断。文章指出，当前我国有声出版平台间接侵权责任认定存在规则混乱、法律规定不明确、裁判标准差异大等问题，原因在于过错责任原则与避风港规则交织冲突。文章提出，应重建过错责任解释体系，优化法律框架条文，并细化合理注意义务。",
    structure: [
      ["确认平台身份", "区分网络内容服务提供者和网络技术服务提供者，间接侵权责任主要适用于后者。"],
      ["认定责任", "综合判断主观过错、明知或应知、通知—删除义务、平台管控能力和平台参与行为。"],
      ["指出问题", "现有规则混乱、法律规定不清晰、裁判标准差异大。"],
      ["提出改进", "重建过错责任解释体系，优化法律框架，细化合理注意义务。"],
    ],
    takeaway: "这篇适合讲“法律责任”：平台已不能总被视为中立技术通道，平台越参与传播，越需要承担清晰的注意义务。",
    terms: [
      ["有声出版平台", "音频内容服务平台，可分为网络内容服务提供者、网络技术服务提供者，以及兼具两种身份的平台。"],
      ["著作权", "作者或权利人对作品享有的人身权和财产权，文中主要涉及文字作品改编为有声书及录音制品上传平台的权利。"],
      ["权利人", "对作品享有著作权，并有权发出侵权通知、要求停止侵权和追究责任的主体。"],
      ["直接侵权", "平台作为内容服务提供者直接上传或发布侵权内容，需要对自己提供的内容负责。"],
      ["间接侵权", "平台没有直接上传侵权内容，但因帮助或教唆他人侵权，并存在主观过错，可能承担连带责任。"],
      ["避风港规则", "网络技术服务提供者在接到有效通知后及时删除或断开侵权链接，可在一定条件下免责。"],
      ["通知—删除义务", "平台收到包含必要作品信息的侵权通知后，应及时删除或断开链接，否则可能承担责任。"],
      ["明知与应知", "明知是实际知道侵权存在；应知是侵权事实明显到平台理应意识到但可能实际不知道。"],
      ["红旗标准", "侵权行为明显到像红旗一样醒目时，才更容易认定平台应当知道侵权存在。"],
      ["合理注意义务", "判断平台是否有过错的客观标准，可分为普遍审查义务、较高注意义务和特殊注意义务。"],
    ],
  },
  {
    id: "credit-governance",
    number: "05",
    tag: "版权治理",
    colorDot: "🟢",
    title: "《数字出版平台版权保护中信用治理嵌入机理研究》",
    shortTitle: "版权保护中的信用治理",
    authors: "王东",
    icon: ShieldCheck,
    accent: "bg-teal-500",
    soft: "bg-teal-50",
    border: "border-teal-200",
    oneLine: "版权保护需要从“通知—删除”的被动响应，转向信用约束下的主动治理。",
    object: "数字出版平台版权保护与信用治理嵌入机制",
    method: "理论分析 + 政策法律分析",
    keywords: ["信用治理", "版权保护", "AI生成内容", "区块链", "知识图谱", "智能合约"],
    summary:
      "这篇文章围绕数字出版平台版权保护问题，提出将信用治理嵌入版权保护体系。文章指出，数字出版平台面临侵权传播速度快、AI生成内容版权归属不清、深度伪造模糊原创与侵权边界、平台责任认定困难等问题，传统“通知—删除”规则已难以适应现实需要。文章采用“逻辑—功能—路径”框架，提出信用治理的嵌入逻辑包括主体协同、技术驱动和生态耦合；其功能包括保障版权权益、优化创作传播收益生态、强化全周期保护效能；优化路径则包括推动信用算法和版权监测技术融合、构建分层分类信用治理规则、完善跨平台信用信息共享和协同惩戒机制。",
    structure: [
      ["治理问题", "侵权传播快、AI生成内容归属不清、深度伪造模糊边界、平台责任难以认定。"],
      ["嵌入逻辑", "主体协同、技术驱动和生态耦合共同推动信用治理进入版权保护体系。"],
      ["功能作用", "保障版权权益，优化创作传播收益生态，强化全周期保护效能。"],
      ["优化路径", "融合信用算法与版权监测技术，构建分层分类规则，完善跨平台信用共享和协同惩戒。"],
    ],
    takeaway: "这篇适合讲“平台治理”：版权治理不能只靠事后删除，而要通过信用档案、区块链存证和跨平台惩戒实现主动治理。",
    terms: [
      ["信用治理", "将社会信用体系引入数字出版平台版权保护，通过信用评价、激励与惩戒机制约束主体行为。"],
      ["信用穿透监管", "突破单一平台或单一环节限制，对数字出版内容生产、传播、交易全流程进行信用追踪与协同惩戒。"],
      ["知识图谱", "通过实体关系网络和语义推理模型，进行实体抽取、关系建模和图谱构建，用于识别抄袭、洗稿等隐性侵权风险。"],
      ["智能合约", "以数字代码构建的电子协议，可自动执行内容授权、使用范围、版税分成等版权交易条件。"],
      ["区块链存证", "把作品元数据、授权协议和交易记录上链，形成不可篡改的数字信用凭证。"],
      ["避风港规则失灵", "AI生成内容、深度伪造和算法推荐使平台不再完全符合技术中立，传统通知—删除规则面临局限。"],
    ],
  },
  {
    id: "children-platform-control",
    number: "06",
    tag: "平台权力",
    colorDot: "🟠",
    title: "《机构如何应对数字平台控制？——以我国少儿出版机构战略性应对行为为例》",
    shortTitle: "少儿出版机构应对平台控制",
    authors: "刘文斌、张大伟",
    icon: Baby,
    accent: "bg-amber-500",
    soft: "bg-amber-50",
    border: "border-amber-200",
    oneLine: "平台通过流量、低价和可见度控制出版机构，机构则通过优化、操纵和回避应对。",
    object: "我国少儿出版机构面对数字平台控制的战略性应对行为",
    method: "半结构化深度访谈 + 资料分析 + 案例分析",
    keywords: ["平台控制", "少儿出版", "流量分配", "低价竞争", "优化", "操纵", "回避"],
    summary:
      "这篇文章以我国少儿出版机构为研究对象，探讨数字平台如何通过资本获取、规则制定和权力再生产获得市场控制权，以及出版机构如何进行战略性应对。文章指出，平台通过流量分配、低价销售和商品可见度控制，增强出版机构对平台的依赖，并压缩出版利润。面对平台控制，少儿出版机构采取三类策略：一是优化生产、营销、技术与组织结构；二是通过集体与个体行为操纵或干预平台规则；三是通过自主或合作方式回避平台控制的销售市场。文章进一步指出，不同机构经济资本占有量不同，应对策略的系统性、主动性和效果也不同，这可能加剧出版产业两极分化。",
    structure: [
      ["研究对象", "以我国少儿出版机构为对象，考察其面对数字平台控制时的战略性应对。"],
      ["控制逻辑", "平台通过资本获取、规则制定和权力再生产获得市场控制权。"],
      ["控制手段", "流量分配、低价销售、商品可见度控制和议价权压缩，使出版机构形成平台依赖。"],
      ["应对策略", "优化生产营销技术与组织结构，操纵或干预平台规则，回避平台控制并拓展替代销售场域。"],
      ["进一步影响", "不同经济资本水平导致应对效果不同，可能加剧出版产业两极分化。"],
    ],
    takeaway: "这篇适合讲“平台权力”：平台化不只是效率提升，也会带来控制、依赖、低价竞争和产业分化。",
    terms: [
      ["网商", "利用互联网作为商业经营平台，开展采购、销售、信息展示等经营活动的企业或个人。"],
      ["隐形牢笼", "平台通过算法黑箱加工流量，并用分配规则控制经营主体行为的状态。"],
      ["可感知集团", "企业通过观察其他企业的产出和收益来判断自身生态位，并在结构性约束下形成行动逻辑。"],
      ["结构洞", "不同市场群体之间的信息或关系空隙，占据结构洞的主体能掌握更多信息和连接优势。"],
      ["经济场域", "由特定规则与权力关系构成的社会空间，行动者利用经济资本、文化资本、社会资本和数据资本互动与争夺。"],
      ["惯习", "行动者在特定历史阶段和社会结构中形成的、可随场域变化而调整的主体性倾向。"],
      ["战略性应对", "机构面对规则压力时采取的行动，包括被动顺从、优化、主动回避、反抗和操纵等。"],
      ["优化/操纵/回避策略", "优化是顺应平台规则进行调整；操纵是试图改变既有规则；回避是转移展示与交易场域，拓展平台控制之外的空间。"],
    ],
  },
];

const themes = [
  { title: "机制", text: "平台通过技术底座、资源组织、连接机制和治理规则重组出版流程。", icon: Workflow },
  { title: "权力", text: "平台掌握流量、算法、数据和规则，影响内容可见性与文化评价。", icon: Network },
  { title: "治理", text: "版权保护、间接侵权、信用治理和合理注意义务需要重新界定。", icon: Scale },
  { title: "转型", text: "出版机构从图书销售走向知识服务、场景体验和生态运营。", icon: Building2 },
];

const synthesis = [
  {
    title: "一、平台化的生成与运作机制",
    text:
      "出版平台化首先是一种新的组织机制。刘玥、黄楚新、李一凡指出，数智出版平台化不是智能技术的简单叠加，而是由技术底座、资源组织、连接机制和治理规则共同构成的价值创造结构。王庆则从“内容+平台+服务”模式说明实践路径：平台承担资源汇聚、数据沉淀和生态连接功能，使图书延伸为课程、研学、文化体验和知识服务。",
  },
  {
    title: "二、平台权力与市场控制",
    text:
      "平台化带来新的权力结构。刘文斌、张大伟指出，数字平台通过“资本获取—规则制定—权力再生产”的逻辑获得市场控制权，并借助流量分配、低价销售和商品可见度压缩出版机构利润。肖剑、魏琳琳进一步表明，亚马逊可以通过算法推荐、数字圈地、平台监控和市场捕获，将书籍、阅读行为和用户评价转化为可计算、可垄断的数据资产。",
  },
  {
    title: "三、平台治理与法律责任",
    text:
      "出版平台化也带来版权保护、责任认定和规则重建问题。王东指出，AI生成内容、深度伪造和跨平台传播使传统“通知—删除”规则难以适应平台版权保护，应将信用治理嵌入版权保护体系。杨昆则聚焦有声出版平台的著作权间接侵权责任，强调需区分平台身份，并综合考量主观过错、明知或应知、通知—删除义务、平台管控能力和合理注意义务。",
  },
  {
    title: "四、出版机构转型与价值重构",
    text:
      "在平台化环境中，出版机构既要通过内容资源化、课程开发、知识服务、场景体验、IP延伸和平台运营扩展价值，也要警惕平台依赖、低价竞争、算法控制和文化价值弱化。王庆强调出版机构应转向知识服务提供者、文化体验组织者和平台生态运营者；刘文斌、张大伟则指出，机构会通过优化、操纵和回避三类策略减少平台控制。",
  },
];

function cls(...items) {
  return items.filter(Boolean).join(" ");
}

export default function LiteratureReviewDashboard() {
  const [selectedId, setSelectedId] = useState(papers[0].id);
  const [query, setQuery] = useState("");
  const selected = papers.find((paper) => paper.id === selectedId) || papers[0];

  const filteredPapers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return papers;
    return papers.filter((paper) => {
      const haystack = [
        paper.title,
        paper.shortTitle,
        paper.authors,
        paper.tag,
        paper.object,
        paper.method,
        paper.oneLine,
        paper.summary,
        paper.takeaway,
        ...paper.keywords,
        ...paper.structure.flat(),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const SelectedIcon = selected.icon;

  return (
    <div className="min-h-screen bg-[#f8f4ec] text-neutral-950">
      <div className="mx-auto max-w-7xl px-5 py-8 lg:px-10">
        <motion.header
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem] border-2 border-neutral-900 bg-[#fffaf1] p-7 shadow-[8px_8px_0_#111] lg:p-9"
        >
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-200" />
          <div className="absolute bottom-5 right-8 hidden rounded-full border-2 border-neutral-900 bg-white px-5 py-3 text-lg font-black shadow-[4px_4px_0_#111] lg:block">
            机制 → 权力 → 治理 → 转型
          </div>
          <div className="relative max-w-4xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-1.5 text-sm font-black text-white">
              <Sparkles size={16} /> 基于6篇主要文献
            </p>
            <h1 className="text-5xl font-black leading-tight tracking-tight lg:text-7xl">
              出版平台化研究综述
            </h1>
          </div>
        </motion.header>

        <section className="mt-8 grid gap-5 md:grid-cols-4">
          {themes.map((theme, index) => {
            const Icon = theme.icon;
            return (
              <motion.div
                key={theme.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.35 }}
                className="rounded-3xl border-2 border-neutral-900 bg-white p-5 shadow-[4px_4px_0_#111]"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100">
                  <Icon size={26} />
                </div>
                <h2 className="text-2xl font-black">{theme.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{theme.text}</p>
              </motion.div>
            );
          })}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.25fr]">
          <aside className="rounded-[2rem] border-2 border-neutral-900 bg-white p-5 shadow-[6px_6px_0_#111]">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-3xl font-black">论文导航</h2>
                <p className="mt-1 text-sm text-neutral-500">点击切换右侧知识卡片</p>
              </div>
              <div className="rounded-full bg-neutral-950 px-3 py-1 text-sm font-black text-white">6 篇</div>
            </div>

            <label className="mb-5 flex items-center gap-3 rounded-2xl border-2 border-neutral-200 bg-[#fffaf1] px-4 py-3 focus-within:border-neutral-900">
              <Search size={20} className="text-neutral-500" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索：版权、AI、平台控制……"
                className="w-full bg-transparent text-base outline-none placeholder:text-neutral-400"
              />
            </label>

            <div className="space-y-3">
              {filteredPapers.map((paper) => {
                const Icon = paper.icon;
                const isActive = paper.id === selected.id;
                return (
                  <button
                    key={paper.id}
                    onClick={() => setSelectedId(paper.id)}
                    className={cls(
                      "group flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition",
                      isActive
                        ? "border-neutral-900 bg-orange-50 shadow-[4px_4px_0_#111]"
                        : "border-neutral-200 bg-[#fffdf8] hover:border-neutral-900 hover:shadow-[3px_3px_0_#111]"
                    )}
                  >
                    <span className={cls("flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-black text-white", paper.accent)}>
                      {paper.number}
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-neutral-900 bg-white">
                      <Icon size={23} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="mb-1 inline-flex rounded-full bg-neutral-900 px-2 py-0.5 text-xs font-black text-white">{paper.tag}</span>
                      <span className="block truncate text-lg font-black">{paper.shortTitle}</span>
                      <span className="block truncate text-sm text-neutral-500">{paper.authors}</span>
                    </span>
                    <ChevronRight className={cls("shrink-0 transition", isActive && "translate-x-1")} />
                  </button>
                );
              })}
            </div>
          </aside>

          <main className="rounded-[2rem] border-2 border-neutral-900 bg-[#fffaf1] p-6 shadow-[6px_6px_0_#111]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div className={cls("flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-neutral-900 text-white", selected.accent)}>
                      <SelectedIcon size={34} />
                    </div>
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-neutral-950 px-3 py-1 text-sm font-black text-white">{selected.tag}</span>
                        <span className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-sm font-bold">{selected.colorDot} {selected.authors}</span>
                      </div>
                      <h2 className="text-3xl font-black leading-tight lg:text-4xl">{selected.title}</h2>
                      <p className="mt-3 text-xl font-bold leading-relaxed text-neutral-700">{selected.oneLine}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <InfoCard title="研究重点" text={selected.object} icon={FileText} />
                  <InfoCard title="研究方法" text={selected.method} icon={Search} />
                </div>

                <div className="mt-5 rounded-3xl border-2 border-neutral-900 bg-white p-5">
                  <h3 className="mb-3 text-2xl font-black">论文摘要速读</h3>
                  <p className="text-lg leading-relaxed text-neutral-700">{selected.summary}</p>
                </div>

                <div className="mt-5 rounded-3xl border-2 border-neutral-900 bg-white p-5">
                  <h3 className="mb-4 text-2xl font-black">关键词</h3>
                  <div className="flex flex-wrap gap-2">
                    {selected.keywords.map((keyword) => (
                      <span key={keyword} className={cls("rounded-full border px-3 py-1.5 text-sm font-black", selected.soft, selected.border)}>
                        #{keyword}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-3xl border-2 border-neutral-900 bg-white p-5">
                  <h3 className="mb-4 text-2xl font-black">对应专业术语</h3>
                  <div className="grid gap-3 md:grid-cols-2">
                    {selected.terms.map(([term, definition]) => (
                      <div key={term} className={cls("rounded-2xl border p-4", selected.soft, selected.border)}>
                        <h4 className="text-lg font-black">{term}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-neutral-700">{definition}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-3xl border-2 border-neutral-900 bg-white p-5">
                  <h3 className="mb-5 text-2xl font-black">论文结构速读</h3>
                  <div className="grid gap-4">
                    {selected.structure.map(([label, text], index) => (
                      <div key={label} className="grid gap-3 rounded-2xl bg-[#fffaf1] p-4 md:grid-cols-[10rem_1fr]">
                        <div className="flex items-center gap-3">
                          <span className={cls("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black text-white", selected.accent)}>{index + 1}</span>
                          <h4 className="text-lg font-black">{label}</h4>
                        </div>
                        <p className="leading-relaxed text-neutral-700">{text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </main>
        </section>

        <section className="mt-8 rounded-[2rem] border-2 border-neutral-900 bg-white p-6 shadow-[6px_6px_0_#111]">
          <div className="mb-5 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-4xl font-black">六篇论文横向对比</h2>
            </div>
            <span className="rounded-full bg-orange-100 px-4 py-2 font-black">比较维度：重点 / 方法 / 关键词 / 结论</span>
          </div>

          <div className="overflow-x-auto rounded-3xl border-2 border-neutral-900">
            <div className="min-w-[980px]">
              <div className="grid grid-cols-[1.15fr_1fr_1fr_1.35fr] bg-neutral-950 text-sm font-black text-white">
                <div className="p-4">论文</div>
                <div className="p-4">研究重点</div>
                <div className="p-4">研究方法</div>
                <div className="p-4">核心结论</div>
              </div>
              {papers.map((paper, index) => (
                <div key={paper.id} className={cls("grid grid-cols-[1.15fr_1fr_1fr_1.35fr] text-sm", index % 2 ? "bg-[#fffaf1]" : "bg-white")}>
                  <div className="border-t border-neutral-200 p-4 font-black">{paper.shortTitle}</div>
                  <div className="border-t border-neutral-200 p-4 text-neutral-700">{paper.object}</div>
                  <div className="border-t border-neutral-200 p-4 text-neutral-700">{paper.method}</div>
                  <div className="border-t border-neutral-200 p-4 text-neutral-700">{paper.conclusion || paper.oneLine}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] border-2 border-neutral-900 bg-[#fffaf1] p-6 shadow-[6px_6px_0_#111]">
            <h2 className="text-4xl font-black">总结</h2>
            <p className="mt-2 text-neutral-600">把六篇论文按“机制—权力—治理—转型”重新组织。</p>
            <div className="mt-6 space-y-4">
              {synthesis.map((item, index) => (
                <div key={item.title} className="flex gap-4 rounded-2xl border-2 border-neutral-900 bg-white p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-black text-white">{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-black">{item.title}</h3>
                    <p className="mt-1 leading-relaxed text-neutral-700">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border-2 border-neutral-900 bg-neutral-950 p-6 text-white shadow-[6px_6px_0_#f97316]">
            <h2 className="text-4xl font-black">总结</h2>
            <div className="mt-6 space-y-5">
              <p className="rounded-2xl bg-white/10 p-5 text-2xl font-black leading-relaxed">
                出版平台化不是传统出版业简单向线上迁移，而是在数字技术、人工智能、平台经济和数据算法共同作用下发生的系统性重构。
              </p>
              <p className="rounded-2xl bg-white/10 p-5 text-xl leading-relaxed text-orange-100">
                它一方面带来内容资源化、知识服务化、场景体验化和生态运营的新空间，另一方面也带来平台控制、版权风险、数据垄断、低价竞争、算法依赖和文化价值商品化等问题。
              </p>
              <p className="rounded-2xl border border-white/20 bg-orange-500 p-5 text-xl font-black leading-relaxed text-white">
                未来出版业的关键，是在技术创新、产业升级、版权秩序与文化责任之间找到平衡。
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function InfoCard({ title, text, icon: Icon }) {
  return (
    <div className="rounded-3xl border-2 border-neutral-900 bg-white p-5">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-100">
          <Icon size={23} />
        </div>
        <h3 className="text-xl font-black">{title}</h3>
      </div>
      <p className="leading-relaxed text-neutral-700">{text}</p>
    </div>
  );
}
