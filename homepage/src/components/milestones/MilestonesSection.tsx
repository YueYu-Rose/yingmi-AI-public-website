import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const partnerItems = [
  { name: '阿里云百炼', icon: 'ailabs' },
  { name: '火山引擎', icon: 'volcengine' },
  { name: '百度搜索', icon: 'baidu' },
  { name: '百度智能云', icon: 'bce' },
  { name: '腾讯云', icon: 'tencent' },
] as const;

const milestoneItems = [
  {
    date: '2023年初',
    description: 'ChatGPT 兴起，盈米开始组建 AI 基础能力与数据标注团队，探索 AI 应用',
  },
  {
    date: '2024年5月',
    description: '盈米推出证券基金行业最早面向大众客户的 AI 应用，且慢 AI 小顾',
  },
  {
    date: '2024年9月',
    description: '盈米内容平台（盈米图书馆）系统引入 AI 内容生成能力',
  },
  {
    date: '2024年第三季度',
    description: '着手搭建企业 AI 应用平台，产品和研发团队全员使用 Github Copilot、Cursor、TRAE、Amazon Q 等 AI 编程工具',
  },
  {
    date: '2025年2月',
    description: '且慢 “AI小顾” 深度融合 DeepSeek-R1 深度推理模型',
  },
  {
    date: '2025年3月',
    description: '盈米开启全员拥抱 AI，各业务部门探索 AI 赋能业务流程优化，AI 能力纳入员工考核体系，同时启动 “盈米 AI 开放平台” 项目',
  },
  {
    date: '2025年4月',
    description: '盈米推出财富管理行业首个 MCP Server，盈米且慢 MCP，通过 MCP 对外输出核心投顾等五大专业能力，并陆续上架阿里云百炼、扣子、火山引擎等主流大平台',
  },
];

const newsItems = [
  {
    title: '行业首家，盈米基金 “且慢小顾” AI智能体接入千问',
    date: '2026-08-17',
    isNew: true,
  },
  {
    title: '盈米 AI 联手腾讯 WorkBuddy，你的金融 AI 助手已上线',
    date: '2026-07-24',
  },
  {
    title: '如何打造 “懂金融”“能执行”“能落地” 的金融AI智能体？盈米基金AI解决方案亮相2026中国国际金融展',
    date: '2026-06-22',
  },
];

const PartnerIcon: React.FC<{ type: (typeof partnerItems)[number]['icon'] }> = ({ type }) => {
  if (type === 'ailabs') {
    return (
      <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
        <defs>
          <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#7C61FF" />
            <stop offset="100%" stopColor="#2ED6C8" />
          </linearGradient>
        </defs>
        <path d="M10 16 24 8l14 8-14 8z" fill="url(#g1)" />
        <path d="M10 16v16l14 8V24z" fill="#5D68F8" />
        <path d="M38 16v16l-14 8V24z" fill="#1BBFC2" />
      </svg>
    );
  }

  if (type === 'volcengine') {
    return (
      <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
        <defs>
          <linearGradient id="g2" x1="0" x2="0.9" y1="0" y2="1">
            <stop offset="0%" stopColor="#1387FF" />
            <stop offset="100%" stopColor="#2AD6B8" />
          </linearGradient>
        </defs>
        <path d="M14 36 21 10l4 26z" fill="#1391FF" />
        <path d="M23 36 29 6l6 30z" fill="url(#g2)" />
      </svg>
    );
  }

  if (type === 'baidu') {
    return (
      <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
        <path d="M12 12h13l11 11-11 11H12z" fill="#7B66FF" />
        <path d="M21 17v12l10-6z" fill="#fff" />
        <path d="M31 14h5v5h-5z" fill="#5DA9FF" />
      </svg>
    );
  }

  if (type === 'bce') {
    return (
      <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
        <path d="M24 8 36 15v14L24 40 12 33V19z" fill="none" stroke="#54C197" strokeWidth="5" />
        <path d="M13 18 24 24v15l-11-6z" fill="#4577FF" />
        <path d="M35 18 24 24v15l11-6z" fill="#F58A5A" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
      <path d="M13 29a11 11 0 0 1 10-15c4 0 7 2 9 5a9 9 0 1 1 1 18H16a8 8 0 1 1-3-8Z" fill="none" stroke="#1FA4FF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const QianwenPreview: React.FC = () => {
  return (
    <div className="relative h-[190px] overflow-hidden rounded-[8px] bg-[radial-gradient(circle_at_20%_30%,rgba(116,158,255,0.32),transparent_38%),radial-gradient(circle_at_88%_18%,rgba(255,255,255,0.9),transparent_20%),linear-gradient(110deg,#EEF4FF_0%,#F7FAFF_48%,#E9F0FF_100%)]">
      <div className="absolute left-8 top-11">
        <div className="text-[20px] font-semibold tracking-[-0.03em] text-[#2D63F6]">
          登录千问APP · 一键唤起且慢小顾
        </div>
        <div className="mt-3 text-[17px] text-[#2A3550]">问基金 | 问市场 | 持仓诊断</div>
        <div className="mt-6 flex h-9 w-[106px] items-center justify-center rounded-full bg-[linear-gradient(180deg,#5B89FF_0%,#3867F6_100%)] text-[14px] font-medium text-white shadow-[0_10px_24px_rgba(60,113,255,0.24)]">
          重磅上线
        </div>
      </div>

      <div className="absolute right-[112px] top-[18px] h-[154px] w-[78px] rounded-[18px] border border-white/70 bg-white/95 p-2 shadow-[0_12px_24px_rgba(74,110,180,0.14)]">
        <div className="h-2 w-9 rounded-full bg-[#DDE7FA]" />
        <div className="mt-3 space-y-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className={`h-5 w-5 rounded-full ${index % 2 === 0 ? 'bg-[#5B89FF]' : 'bg-[#7BC7FF]'}`} />
              <div className="h-2 flex-1 rounded-full bg-[#E8EEF8]" />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute right-[34px] top-[10px] h-[172px] w-[90px] rounded-[20px] border border-white/70 bg-white p-2 shadow-[0_16px_32px_rgba(74,110,180,0.16)]">
        <div className="mx-auto h-2 w-10 rounded-full bg-[#DBE5F7]" />
        <div className="mt-3 space-y-2.5">
          {Array.from({ length: 7 }).map((_, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className={`h-5 w-5 rounded-full ${index % 3 === 0 ? 'bg-[#4F7FF9]' : index % 3 === 1 ? 'bg-[#FAAA73]' : 'bg-[#79D7D1]'}`} />
              <div className="space-y-1.5">
                <div className="h-1.5 w-10 rounded-full bg-[#D8E2F4]" />
                <div className="h-1.5 w-7 rounded-full bg-[#E6EEF9]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const MilestonesSection: React.FC = () => {
  return (
    <section id="milestones-section" className="bg-white">
      <section className="bg-[#F5F5F5] px-6 py-[48px] sm:px-8 md:py-[56px]">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-center text-[32px] font-medium tracking-[-0.04em] text-[#1F2A44] sm:text-[40px]">
            AI生态合作伙伴
          </h2>

          <div className="mt-10 flex flex-wrap items-start justify-center gap-x-14 gap-y-8 sm:gap-x-16">
            {partnerItems.map((partner) => (
              <div key={partner.name} className="flex w-[84px] flex-col items-center text-center">
                <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[16px] bg-white shadow-[0_0_0_1px_rgba(14,32,79,0.04)]">
                  <PartnerIcon type={partner.icon} />
                </div>
                <div className="mt-4 text-[14px] text-[#4B5567]">{partner.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#F0F0F0] px-0 py-[58px]">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-center text-[34px] font-medium tracking-[-0.04em] text-[#1F2A44] sm:text-[42px]">
            关键里程碑
          </h2>
          <p className="mt-4 text-center text-[15px] text-[#8A93A3]">
            每一步，都致力于让金融投资更简单
          </p>

          <div className="mt-14 border-t border-[#DCE4EC] pt-8">
            <div className="overflow-x-auto pb-4">
              <div className="flex min-w-[1680px] gap-6 px-10">
                {milestoneItems.map((item) => (
                  <article key={item.date} className="relative w-[240px] shrink-0 rounded-[16px]">
                    <div className="absolute -top-12 left-1/2 h-6 w-px -translate-x-1/2 bg-[#DCE4EC]" />
                    <div className="absolute -top-[18px] left-1/2 h-[10px] w-[10px] -translate-x-1/2 rounded-full bg-[#66A9F7]" />
                    <div className="absolute -top-2 left-1/2 h-0 w-0 -translate-x-1/2 border-l-[10px] border-r-[10px] border-t-0 border-b-[12px] border-l-transparent border-r-transparent border-b-[#CFE3FB]" />
                    <div className="min-h-[192px] rounded-[16px] bg-[#CFE3FB] px-5 py-5">
                      <h3 className="text-[16px] font-semibold text-[#1F2A44]">{item.date}</h3>
                      <p className="mt-5 text-[15px] leading-8 text-[#22324D]">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-6 text-[#9AA4B4]">
              <button
                type="button"
                aria-label="上一页"
                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-[#F3F5F8] hover:text-[#4A5568]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="下一页"
                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-[#F3F5F8] hover:text-[#4A5568]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] px-6 py-[56px] sm:px-8 md:py-[64px]">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-center text-[34px] font-medium tracking-[-0.04em] text-[#1F2A44] sm:text-[42px]">
            盈米最新动态
          </h2>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.02fr_1fr] lg:items-start">
            <div className="rounded-[16px] bg-white p-4 shadow-[0_0_0_1px_rgba(15,23,42,0.02)]">
              <QianwenPreview />
              <div className="px-2 pb-2 pt-5">
                <h3 className="text-[18px] leading-9 text-[#1F2A44]">
                  行业首家，盈米基金“且慢小顾”AI智能体接入千问
                </h3>
                <div className="mt-2 text-[14px] text-[#9AA3AF]">2026-08-17</div>
              </div>
              <div className="pb-2 pt-4">
                <div className="mx-auto flex w-fit items-center gap-3">
                  <span className="h-[4px] w-5 rounded-full bg-[#2F7CFF]" />
                  <span className="h-[4px] w-5 rounded-full bg-[#CFD4DA]" />
                </div>
              </div>
            </div>

            <div className="pt-2">
              <div className="space-y-7">
                {newsItems.map((item, index) => (
                  <article key={item.title}>
                    <div className="flex items-start gap-3">
                      <h3 className="text-[18px] leading-9 text-[#1F2A44]">{item.title}</h3>
                      {item.isNew ? (
                        <span className="mt-[6px] text-[16px] text-[#FB7A29]">new</span>
                      ) : null}
                    </div>
                    <div className="mt-1 text-[14px] text-[#9AA3AF]">{item.date}</div>
                    {index < newsItems.length - 1 ? null : (
                      <a href="#" className="mt-4 inline-block text-[18px] text-[#2F7CFF]">
                        查看更多
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};
