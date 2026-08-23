import { EcosystemFlowNode, EcosystemLayerItem, GlobeMarker } from '../types';

export const globeMarkersData: GlobeMarker[] = [
  {
    id: 'mcp',
    name: '盈米MCP',
    enName: 'Model Context Protocol',
    tagline: '金融场景统一标准化接入协议',
    description:
      'MCP（Model Context Protocol）是连接 AI 模型与外部数据、服务能力的开放标准。盈米 MCP 面向金融场景，提供统一的标准化接入协议，帮助模型安全、稳定地访问盈米的数据与服务能力。',
    latitude: 25,
    longitude: 45,
    color: '#2563eb',
    glowColor: 'rgba(37, 99, 235, 0.4)',
    badge: '数据与服务',
    advantages: [
      '预置 72 项金融专用工具，覆盖五大类数据与服务能力。',
      '统一协议完成接入，开箱即用，数据实时更新。',
    ],
    scenarios: [
      '需要标准化接入盈米金融数据与服务能力。',
      '快速接入外部平台或自有系统。',
    ],
    ctaText: '了解盈米MCP',
  },
  {
    id: 'skills',
    name: '盈米Skills',
    enName: 'Financial Skills',
    tagline: '面向金融场景的专业 AI 能力集合',
    description: '投资专家规则沉淀与调度。',
    latitude: -15,
    longitude: 130,
    color: '#0284c7',
    glowColor: 'rgba(2, 132, 199, 0.4)',
    badge: '场景化封装',
    advantages: ['规则化沉淀专业能力。', '与 MCP 协同调用。'],
    scenarios: ['支持投顾与研究场景调用。'],
    ctaText: '了解盈米Skills',
  },
  {
    id: 'agents',
    name: '盈米智能体',
    enName: 'Financial Agent Matrix',
    tagline: '面向真实业务场景的金融智能体',
    description: '开箱即用，在官网对话即可获得“专家”解答。',
    latitude: 50,
    longitude: 220,
    color: '#1d4ed8',
    glowColor: 'rgba(29, 78, 216, 0.35)',
    badge: '上层应用形态',
    advantages: ['面向真实业务场景落地。'],
    scenarios: ['用于官网体验与业务接待。'],
    ctaText: '了解盈米智能体',
  },
];

export const ecosystemOrder = ['mcp', 'skills', 'lab', 'agents', 'xiaogu'] as const;

export const ecosystemLayersData: Record<string, EcosystemLayerItem> = {
  mcp: {
    id: 'mcp',
    name: '盈米MCP',
    step: '01',
    description:
      'MCP（Model Context Protocol）是连接 AI 模型与外部数据、服务能力的开放标准。盈米 MCP 面向金融场景，提供统一的标准化接入协议，帮助模型安全、稳定地访问盈米的数据与服务能力。',
    accent: 'blue',
    details: [
      '预置 72 项金融专用工具，覆盖五大类数据与服务能力。',
      '统一协议完成接入，开箱即用，数据实时更新。',
    ],
  },
  skills: {
    id: 'skills',
    name: '盈米Skills',
    step: '02',
    description: '投资专家规则沉淀与调度。',
    accent: 'sky',
    details: [],
  },
  lab: {
    id: 'lab',
    name: '盈米实验室',
    step: '03',
    description: '汇聚 MCP 数据管道与 Skills 规则链，沙箱运行验证。',
    accent: 'cyan',
    details: [],
  },
  agents: {
    id: 'agents',
    name: '盈米智能体',
    step: '04',
    description: '开箱即用，在官网对话即可获得“专家”解答。',
    accent: 'indigo',
    details: ['且慢官方策略', '大V认证视频', '机构私有定制'],
  },
  xiaogu: {
    id: 'xiaogu',
    name: 'AI小顾',
    step: '05',
    description:
      'AI 小顾是盈米基于 MCP、Skills 与 Agent 能力打造的旗舰产品。它面向真实投资场景，能够围绕账户分析、市场解读、资产规划等任务提供持续陪伴式服务，帮助用户更高效地理解市场、管理资产与辅助决策。',
    accent: 'navy',
    details: ['账户深度诊断', '市场情绪解读'],
  },
};

export const ecosystemFlowNodes: EcosystemFlowNode[] = [
  {
    id: 'xiaogu',
    step: '05',
    name: 'AI小顾',
    caption: '贯通买方投顾全链路，账户诊断、智能定投、伴随答疑',
    size: 'hero',
  },
  {
    id: 'agents',
    step: '04',
    name: '盈米智能体',
    caption: '开箱即用，在官网对话即可获得“专家”解答。',
    size: 'wide',
    chips: ['且慢官方策略', '大V认证视频', '机构私有定制'],
  },
  {
    id: 'lab',
    step: '03',
    name: '盈米实验室',
    caption: '汇聚 MCP 数据管道与 Skills 规则链，沙箱运行验证',
    size: 'wide',
  },
  {
    id: 'mcp',
    step: '01',
    name: '盈米MCP',
    caption: '72 项金融工具与数据协议',
    size: 'half',
  },
  {
    id: 'skills',
    step: '02',
    name: '盈米Skills',
    caption: '投资专家规则沉淀与调度',
    size: 'half',
  },
];
