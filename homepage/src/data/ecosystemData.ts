import { EcosystemLayerItem, GlobeMarker } from '../types';

export const globeMarkersData: GlobeMarker[] = [
  {
    id: 'mcp',
    name: '盈米MCP',
    enName: 'Model Context Protocol',
    tagline: '金融场景统一标准化接入协议',
    description: 'MCP（Model Context Protocol）是连接 AI 模型与外部数据、服务能力的开放标准。盈米 MCP 面向金融场景，提供统一的标准化接入协议，帮助模型安全、稳定地访问盈米的数据与服务能力。',
    latitude: 25,
    longitude: 45,
    color: '#2563eb', // Blue
    glowColor: 'rgba(37, 99, 235, 0.4)',
    badge: '数据与服务',
    advantages: [
      '预置 72 项金融专用工具，覆盖五大类数据与服务能力。',
      '统一协议完成接入，开箱即用，数据实时更新。',
      '兼顾权限控制与安全合规，帮助机构更低成本地接入。',
    ],
    scenarios: [
      '需要标准化接入盈米金融数据与服务能力。',
      '已熟悉 MCP 协议，可直接配置盈米数据源完成接入。',
      '快速接入 Openclaw、Coze 等外部平台或自有系统。',
    ],
    ctaText: '了解盈米MCP',
  },
  {
    id: 'skills',
    name: '盈米Skills',
    enName: 'Financial Skills',
    tagline: '面向金融场景的专业 AI 能力集合',
    description: '盈米 Skills 是面向金融场景的专业 AI 能力集合。它将基金分析、市场资讯、财富规划、内容生成等能力进行场景化封装，帮助机构快速调用可用能力。',
    latitude: -15,
    longitude: 130,
    color: '#0284c7', // Sky Blue / Cyan
    glowColor: 'rgba(2, 132, 199, 0.4)',
    badge: '场景化封装',
    advantages: [
      '覆盖基金分析、市场资讯、财富规划、内容生成等核心场景。',
      '开通后即可按需启用、统一管理、灵活配置。',
      '与 MCP 深度协同，一个平台 Key 即可访问全部已启用能力。',
    ],
    scenarios: [
      '快速获取基金深度分析、智能选基、组合诊断等专业能力。',
      '自动生成市场早报、投顾内容，提升内容生产效率。',
      '为客户提供财富规划、财务健康体检等陪伴式服务。',
    ],
    ctaText: '了解盈米Skills',
  },
  {
    id: 'agents',
    name: '盈米智能体',
    enName: 'Financial Agent Matrix',
    tagline: '面向真实业务场景独立工作的金融智能体',
    description: 'Agent 是盈米 AI 开放平台中的上层应用形态。它基于 MCP 提供的标准化接入能力，调用 Skills 提供的专业任务能力，进一步形成可面向真实业务场景独立工作的金融智能体。',
    latitude: 50,
    longitude: 220,
    color: '#7c3aed', // Violet / Purple
    glowColor: 'rgba(124, 58, 237, 0.4)',
    badge: '上层应用形态',
    advantages: [
      '基于 MCP 接入数据与服务，保障底层能力统一可控。',
      '调用 Skills 完成分析、生成、诊断等专业任务，实现复杂流程协同。',
      '支持按场景快速组装，便于沉淀研究、投顾、内容与客户服务类智能体产品。',
    ],
    scenarios: [
      '搭建专属基金研究 Agent、投顾助手 Agent、内容生产 Agent、客户服务 Agent。',
      '将金融数据、专业能力与业务流程整合为统一的智能体工作流。',
      '作为旗舰产品与创新场景的孵化层，持续扩展金融 AI 的应用边界。',
    ],
    ctaText: '了解盈米智能体',
  },
];

export const ecosystemLayersData: Record<string, EcosystemLayerItem> = {
  mcp: {
    id: 'mcp',
    name: '盈米MCP',
    subtitle: '',
    category: '底层',
    stage: 1,
    description: '包含金融数据、投研服务、投顾服务、投顾内容、通用服务。',
    details: {
      modes: [
        {
          title: '◆ 模式一:自建应用',
          desc: '获取Key搭建专属金融AI。【适用】AI开发者、前沿用户',
          target: '',
        },
        {
          title: '◆ 模式二:平台配置',
          desc: '在Cursor/Coze配置，提问即调用分析。【适用】投顾、量化、个人投资者',
          target: '',
        },
      ],
    },
  },
  skills: {
    id: 'skills',
    name: '盈米Skills',
    subtitle: '',
    category: '底层',
    stage: 1,
    description: '',
    details: {
      modes: [
        {
          title: '◆ 模式一：自建应用',
          desc: '下载包搭建专属金融AI。',
          target: '',
        },
        {
          title: '◆ 模式二：平台配置',
          desc: '在Cursor/Coze配置，按专家约束沉淀能力。',
          target: '',
        },
      ],
    },
  },
  lab: {
    id: 'lab',
    name: '盈米实验室',
    subtitle: '',
    category: '中间层',
    stage: 2,
    description: 'Agent集市的衍生平台。用户和大V在此利用MCP和Skills创建Agent，解决投资问题。',
    details: {},
  },
  agents: {
    id: 'agents',
    name: '盈米智能体',
    subtitle: '',
    category: '应用层',
    stage: 3,
    description: '开箱即用，在官网对话即可获得“专家”解答',
    details: {},
  },
  xiaogu: {
    id: 'xiaogu',
    name: 'AI小顾',
    subtitle: '',
    category: '顶层',
    stage: 4,
    description: '由Agent、MCP、Skills共同搭建的官方智能体。用户可免费使用，是生态能力的集中展示。',
    details: {},
  },
};
