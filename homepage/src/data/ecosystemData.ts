import { EcosystemLayerItem, GlobeMarker } from '../types';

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
