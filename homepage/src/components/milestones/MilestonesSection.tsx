import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
const aliyunBailianLogo = new URL('../../assets/mcp-sections/aliyun-bailian.png', import.meta.url).href;
const volcengineLogo = new URL('../../assets/mcp-sections/volcengine.png', import.meta.url).href;
const baiduSearchLogo = new URL('../../assets/mcp-sections/baidu-search.png', import.meta.url).href;
const baiduCloudLogo = new URL('../../assets/mcp-sections/baidu-cloud.png', import.meta.url).href;
const tencentCloudLogo = new URL('../../assets/mcp-sections/tencent-cloud.png', import.meta.url).href;
const qianwenNewsImage = new URL('../../assets/mcp-sections/news-qianwen.png', import.meta.url).href;
const workbuddyNewsImage = new URL('../../assets/mcp-sections/news-workbuddy.png', import.meta.url).href;

const partners = [
  { name: '阿里云百炼', logo: aliyunBailianLogo },
  { name: '火山引擎', logo: volcengineLogo },
  { name: '百度搜索', logo: baiduSearchLogo },
  { name: '百度智能云', logo: baiduCloudLogo },
  { name: '腾讯云', logo: tencentCloudLogo },
] as const;

const milestones = [
  { date: '2023年初', description: 'ChatGPT 兴起，盈米开始组建 AI 基础能力与数据标注团队，探索 AI 应用' },
  { date: '2024年5月', description: '盈米推出证券基金行业最早面向大众客户的 AI 应用，且慢 AI 小顾' },
  { date: '2024年9月', description: '盈米在内容平台（盈米图书馆）系统引入 AI 内容生成能力' },
  { date: '2024年第三季度', description: '着手搭建企业 AI 应用平台，产品和研发团队全员使用 Github Copilot、Cursor、TRAE、Amazon Q 等 AI 编程工具' },
  { date: '2025年2月', description: '且慢“AI小顾”深度融合 DeepSeek-R1 深度推理模型' },
  { date: '2025年3月', description: '盈米开启全员拥抱 AI，各业务部门探索 AI 赋能业务流程优化，AI 能力纳入员工考核体系，同时启动“盈米 AI 开放平台”项目' },
  { date: '2025年4月', description: '盈米推出财富管理行业首个 MCP Server，盈米且慢 MCP，通过 MCP 对外输出核心投顾等五大专业能力，并陆续上架阿里云百炼、扣子、火山引擎等主流大平台' },
  { date: '2025年6月', description: '盈米基金举办盈米且慢 MCP 大师赛，涌现 AI 先锋和优秀金融服务案例' },
  { date: '2025年7月', description: '盈米基金与阿里云达成 AI 全栈战略合作' },
  { date: '2025年9月', description: '盈米基金与阿里云联合发布行业首个理财智能体评测集和投顾智能体模型' },
  { date: '2025年9月', description: '盈米且慢 MCP 荣登钛媒体 2025 创新场景“年度 AI 应用 TOP 榜”' },
  { date: '2025年11月', description: '盈米 AI 开放生态平台“2025年度 AI 生态共建卓越贡献伙伴”和“AI 实践先锋”荣誉发布' },
  { date: '2025年11月', description: '且慢 MCP 被权威媒体新华财经《中国基金投顾业务洞察报告（2025）》收录' },
  { date: '2026年2月', description: '且慢 AI 小顾升级 2.0，搭载全新多元模型矩阵，接入且慢 MCP 与智能体生态，自此打破数据与决策的壁垒' },
  { date: '2026年3月', description: '盈米基金且慢推出行业首个投顾龙虾，盈米基金内容合规审查 Skill 重磅全新上线' },
  { date: '2026年4月', description: '盈米基金正式成为阿里云金融 AI 联盟合作伙伴' },
  { date: '2026年4月', description: '盈米 MCP 服务入选工信部“AI产业创新场景应用案例”，为财富管理领域唯一入选的 AI 应用案例' },
  { date: '2026年4月', description: '盈米 AI 公告实验室正式上线' },
  { date: '2026年5月', description: '盈米基金联合阿里云发布“机构 AI 智能体解决方案”，“且慢 AI 小顾 3.0”能力升级，投顾 AI 智能体迈入“主动式服务”、“千人千面”的专业诊断与定制服务新阶段' },
  { date: '2026年6月', description: '盈米基金登陆 2026 中国国际金融展，展示与阿里云联合开发的“机构 AI 智能体解决方案”和升级版“且慢 AI 小顾 3.0”，获行业好评' },
  { date: '2026年7月', description: '盈米 MCP、Skill、Agent 陆续上线腾讯 WorkBuddy' },
  { date: '2026年8月', description: '行业首家，盈米基金且慢小顾智能体接入千问开放平台' },
] as const;

interface OfficialNewsItem {
  title: string;
  date: string;
  href: string;
  image?: string;
  isNew?: boolean;
}

const newsItems: readonly OfficialNewsItem[] = [
  {
    title: '行业首家，盈米基金“且慢小顾”AI智能体接入千问',
    date: '2026-08-17',
    image: qianwenNewsImage,
    href: 'https://www.yingmi.cn/archives/889',
    isNew: true,
  },
  {
    title: '盈米 AI 联手腾讯 WorkBuddy，你的金融 AI 助手已上线',
    date: '2026-07-24',
    image: workbuddyNewsImage,
    href: 'https://www.yingmi.cn/archives/877',
  },
  {
    title: '如何打造“懂金融”“能执行”“能落地”的金融AI智能体？盈米基金AI解决方案亮相2026中国国际金融展',
    date: '2026-06-22',
    href: 'https://www.yingmi.cn/archives/871',
  },
] as const;

const openExternal = (href: string) => {
  window.open(href, '_blank', 'noopener,noreferrer');
};

export const MilestonesSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const timelineContentRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; slide: number } | null>(null);
  const [timelineReady, setTimelineReady] = useState(false);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const updateTimelineControls = useCallback(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    setCanScrollBack(timeline.scrollLeft > 2);
    setCanScrollForward(timeline.scrollLeft < timeline.scrollWidth - timeline.clientWidth - 2);
  }, []);

  useEffect(() => {
    const content = timelineContentRef.current;
    if (!content) return;
    if (typeof IntersectionObserver === 'undefined') {
      setTimelineReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimelineReady(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % 2);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  const scrollTimeline = (direction: -1 | 1) => {
    timelineRef.current?.scrollBy({ left: direction * 1056, behavior: 'smooth' });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: event.clientX, slide: activeSlide };
    event.currentTarget.setPointerCapture(event.pointerId);
    setCarouselPaused(true);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const dragStart = dragStartRef.current;
    if (dragStart) {
      const distance = event.clientX - dragStart.x;
      if (Math.abs(distance) > 45) {
        setActiveSlide(distance < 0 ? 1 : 0);
      }
    }
    dragStartRef.current = null;
    setCarouselPaused(false);
  };

  return (
    <section id="milestones-section" className="bg-white text-[#333]">
      <section className="bg-[#f7f7f7] px-4 pb-[120px] pt-[84px] sm:px-6">
        <div className="mx-auto w-full max-w-[800px]">
          <h2 className="mb-7 text-center text-[36px] font-normal leading-[54px] text-[#333]">
            AI生态合作伙伴
          </h2>
          <div className="flex items-start justify-center gap-x-[72px]">
            {partners.map((partner) => (
              <div key={partner.name} className="flex w-[44px] shrink-0 flex-col items-center">
                <img src={partner.logo} alt={partner.name} className="h-10 w-10 object-contain" />
                <span className="mt-[18px] whitespace-nowrap text-center text-xs leading-[18px] text-[#666]">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-white pb-[108px] pt-[72px]">
        <h2 className="mb-2 text-center text-[36px] font-normal leading-[54px] text-[#333]">
          关键里程碑
        </h2>
        <p className="text-center text-sm leading-[21px] text-[#999]">
          每一步，都致力于让金融投资更简单
        </p>

        <div
          ref={timelineRef}
          onScroll={updateTimelineControls}
          className="mt-[47px] overflow-x-auto overflow-y-hidden pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div
            ref={timelineContentRef}
            className={`relative flex w-max min-w-full gap-x-[60px] pl-[161px] pr-[18px] pt-[57px] transition-all duration-700 ease-out ${
              timelineReady ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <div className="absolute left-0 right-0 top-[26px] h-px bg-[#e1e1e1]" />
            {milestones.map((item, index) => (
              <article
                key={`${item.date}-${index}`}
                className="group relative w-[204px] shrink-0 cursor-default"
              >
                <div className="absolute -top-[57px] left-1/2 h-[31px] w-px -translate-x-1/2 bg-[#d9d9d9]" />
                <div className="absolute -top-[36px] left-1/2 h-[10px] w-[10px] -translate-x-1/2 rounded-full border-2 border-white bg-[#b8b8b8] shadow-[0_0_0_1px_#b8b8b8] transition-colors duration-200 group-hover:bg-[#1b88ee] group-hover:shadow-[0_0_0_1px_#1b88ee]" />
                <div className="text-[15px] font-semibold leading-[22.5px] text-[#333] transition-colors duration-200 group-hover:text-[#1b88ee]">
                  {item.date}
                </div>
                <p className="mt-[11px] text-[13px] font-normal leading-[22.75px] text-[#333] transition-colors duration-200 group-hover:text-[#666]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-[27px] flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => scrollTimeline(-1)}
            disabled={!canScrollBack}
            className="flex h-8 w-8 items-center justify-center border-0 bg-transparent text-[#999] transition-[border-color,color,background] duration-200 hover:text-[#1b88ee] disabled:cursor-default disabled:text-[#ccc]"
            aria-label="上一页"
          >
            <ChevronLeft className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => scrollTimeline(1)}
            disabled={!canScrollForward}
            className="flex h-8 w-8 items-center justify-center border-0 bg-transparent text-[#999] transition-[border-color,color,background] duration-200 hover:text-[#1b88ee] disabled:cursor-default disabled:text-[#ccc]"
            aria-label="下一页"
          >
            <ChevronRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>
        </div>
      </section>

      <section className="bg-[#f7f7f7] px-10 pb-[83px] pt-[71px] max-sm:px-5">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="mb-[32px] text-center text-[36px] font-normal leading-[54px] text-[#333]">
            盈米最新动态
          </h2>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-[526px_1fr] md:gap-12">
            <div
              className="min-w-0 select-none overflow-hidden"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                dragStartRef.current = null;
                setCarouselPaused(false);
              }}
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
            >
              <div
                className="flex cursor-grab transition-transform duration-500 ease-out active:cursor-grabbing"
                style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
              >
                {newsItems.slice(0, 2).map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => openExternal(item.href)}
                    className="w-full shrink-0 bg-transparent text-left"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      className="h-[160px] w-full object-cover"
                    />
                    <p className="mt-3 text-base font-normal leading-[25.6px] text-[#333]">
                      {item.title}
                    </p>
                    <span className="mt-1 block text-xs leading-[18px] text-[#999]">
                      {item.date}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-3 flex h-4 items-center justify-center gap-2">
                {[0, 1].map((slide) => (
                  <button
                    key={slide}
                    type="button"
                    aria-label={`切换到第${slide + 1}条动态`}
                    onClick={() => setActiveSlide(slide)}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      activeSlide === slide ? 'w-5 bg-[#1b88ee]' : 'w-3 bg-[#d8d8d8]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="min-w-0">
              <ul>
                {newsItems.map((item) => (
                  <li key={item.href} className="mb-[22px]">
                    <button
                      type="button"
                      onClick={() => openExternal(item.href)}
                      className="group w-full cursor-pointer bg-transparent text-left"
                    >
                      <div className="flex items-start gap-2">
                        <p className="text-base font-normal leading-6 text-[#333] transition-colors duration-200 group-hover:text-[#1b88ee]">
                          {item.title}
                        </p>
                        {item.isNew ? (
                          <span className="shrink-0 text-base leading-6 text-[#fa440c]">new</span>
                        ) : null}
                      </div>
                      <span className="mt-1 block text-xs leading-[18px] text-[#999]">
                        {item.date}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openExternal('https://www.yingmi.cn/channel/news')}
                className="text-base leading-[22px] text-[#1b88ee] transition-transform duration-200 hover:translate-x-1"
              >
                查看更多
              </button>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default MilestonesSection;
