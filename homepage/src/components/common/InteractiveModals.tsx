import React, { useState } from 'react';
import { X, Key, Copy, Check, Terminal, Database, Cpu, Sparkles, Send, ShieldCheck, CheckCircle2, Layers, ArrowRight } from 'lucide-react';
import { ScenarioPractice } from '../../types';

interface ConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsoleModal: React.FC<ConsoleModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'keys' | 'mcp_test' | 'config'>('keys');
  const [apiKeyCopied, setApiKeyCopied] = useState(false);
  const [testPrompt, setTestPrompt] = useState('帮我分析易方达蓝筹精选近三年的最大回撤及行业集中度');
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  if (!isOpen) return null;

  const mockApiKey = 'ym_live_sk_98f4a817b2e347c6a51d99042b78ce12';

  const handleCopyKey = () => {
    navigator.clipboard.writeText(mockApiKey);
    setApiKeyCopied(true);
    setTimeout(() => setApiKeyCopied(false), 2000);
  };

  const handleRunMcpTest = () => {
    setIsTesting(true);
    setTestResponse(null);
    setTimeout(() => {
      setIsTesting(false);
      setTestResponse(
        JSON.stringify(
          {
            status: 'success',
            protocol: 'MCP/2024-11-05',
            timestamp: new Date().toISOString(),
            tool_call: 'yingmi_mcp_fund_deep_analysis',
            parameters: {
              fund_code: '005827.OF',
              fund_name: '易方达蓝筹精选混合',
              time_range: '3Y',
            },
            data: {
              max_drawdown_3y: '-43.25%',
              annualized_volatility: '21.4%',
              sharpe_ratio_3y: '-0.18',
              top3_industries: [
                { name: '食品饮料 (白酒)', weight: '36.8%' },
                { name: '消费者服务 (免税/出行)', weight: '14.2%' },
                { name: '银行/非银金融', weight: '12.5%' },
              ],
              expert_advisory_synthesis:
                '【盈米Skills规则评估】该基金重仓消费与港股核心资产，近三年受行业估值中枢下移影响回撤较深。当前估值处于历史15%分位，建议采取定投方式平滑成本，单只基金仓位不宜超过总权益资产的20%。',
            },
          },
          null,
          2
        )
      );
    }, 700);
  };

  return (
    <div
      id="modal-console-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="modal-console-dialog"
        className="w-full max-w-3xl bg-white rounded-3xl border border-sky-200/90 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">盈米 AI 管理中心</h3>
              <p className="text-xs text-slate-300">开发者 API 密钥管理与 MCP 协议在线调试</p>
            </div>
          </div>

          <button
            id="btn-close-console"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Nav Tabs */}
        <div className="px-6 border-b border-slate-200 bg-slate-50 flex items-center gap-4">
          <button
            onClick={() => setActiveTab('keys')}
            className={`py-3 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'keys'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            API 凭证与额度
          </button>
          <button
            onClick={() => setActiveTab('mcp_test')}
            className={`py-3 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'mcp_test'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            MCP 协议在线调用沙箱
          </button>
          <button
            onClick={() => setActiveTab('config')}
            className={`py-3 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'config'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Cursor / Coze 一键配置指南
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {activeTab === 'keys' && (
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">
                  默认开发者 API Key (Production / Sandbox)
                </label>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <Key className="w-4 h-4 text-blue-600 ml-2 shrink-0" />
                  <span className="font-mono text-xs text-slate-800 flex-1 truncate select-all">
                    {mockApiKey}
                  </span>
                  <button
                    id="btn-copy-api-key"
                    onClick={handleCopyKey}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 flex items-center gap-1 transition-colors"
                  >
                    {apiKeyCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>复制 Key</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Usage stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-100 text-center">
                  <div className="text-xs text-slate-500">本月免费额度</div>
                  <div className="text-xl font-bold text-blue-900 mt-1 font-mono">100,000 次</div>
                  <div className="text-[10px] text-emerald-600 mt-0.5">剩余 98.4%</div>
                </div>

                <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-100 text-center">
                  <div className="text-xs text-slate-500">MCP 活跃连接数</div>
                  <div className="text-xl font-bold text-blue-900 mt-1 font-mono">4 个</div>
                  <div className="text-[10px] text-blue-600 mt-0.5">Cursor, Coze, App</div>
                </div>

                <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-100 text-center">
                  <div className="text-xs text-slate-500">服务保障等级</div>
                  <div className="text-xl font-bold text-blue-900 mt-1 font-mono">99.99%</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">金融级专线</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mcp_test' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  输入测试金融投研问答或基金指令:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={testPrompt}
                    onChange={(e) => setTestPrompt(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="输入问题..."
                  />
                  <button
                    id="btn-run-mcp-test"
                    onClick={handleRunMcpTest}
                    disabled={isTesting}
                    className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-blue-500/20 disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isTesting ? '正在调用 MCP...' : '在线执行'}</span>
                  </button>
                </div>
              </div>

              {testResponse && (
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="font-mono">Response Payload (MCP JSON-RPC)</span>
                    <span className="text-emerald-600 font-semibold">200 OK · 58ms</span>
                  </div>
                  <pre className="p-4 rounded-xl bg-slate-900 text-sky-300 text-[11px] font-mono leading-relaxed overflow-x-auto border border-slate-800">
                    {testResponse}
                  </pre>
                </div>
              )}
            </div>
          )}

          {activeTab === 'config' && (
            <div className="space-y-4 text-xs text-slate-700">
              <p className="font-semibold text-slate-900">
                将盈米 MCP 协议直接接入 Cursor 配置文件 (mcp.json):
              </p>
              <pre className="p-4 rounded-xl bg-slate-900 text-sky-300 text-[11px] font-mono leading-relaxed overflow-x-auto">
{`{
  "mcpServers": {
    "yingmi-finance": {
      "command": "npx",
      "args": ["-y", "@yingmi/mcp-server@latest"],
      "env": {
        "YINGMI_API_KEY": "${mockApiKey}",
        "YINGMI_ENDPOINT": "https://api.yingmi.com/mcp/v1"
      }
    }
  }
}`}
              </pre>
              <p className="text-slate-500 text-[11px]">
                配置完成后，在 Cursor 对话中直接输入 "@yingmi 诊断当前持仓基金" 即可实时调用盈米数据底座。
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 px-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            所有 API 请求经金融级脱敏与签名校验
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold"
          >
            完成
          </button>
        </div>
      </div>
    </div>
  );
};

interface CapabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  scenario?: ScenarioPractice | null;
}

export const CapabilityModal: React.FC<CapabilityModalProps> = ({
  isOpen,
  onClose,
  scenario,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      id="modal-capability-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="modal-capability-dialog"
        className="w-full max-w-xl bg-white rounded-3xl border border-sky-200/90 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-sky-300" />
            <div>
              <h3 className="text-base font-bold">
                {scenario ? `接入申请 · ${scenario.title}` : '了解盈米 AI 平台能力与接入'}
              </h3>
              <p className="text-xs text-blue-200">
                机构定制 / 开发者支持 / 买方投顾方案赋能
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">
                申请已成功提交
              </h4>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                盈米金融科技架构师团队将在 1 个工作日内与您取得联系，并开通测试环境白名单。
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
              >
                关闭
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  机构名称 / 团队名称
                </label>
                <input
                  type="text"
                  required
                  placeholder="例如: 某基金公司 / 量化投研团队"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:outline-hidden focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    联系人姓名
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="姓名"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:outline-hidden focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    联系电话 / 微信
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="手机号码"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:outline-hidden focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  意向接入模块
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {['盈米 MCP 数据底座', '盈米 Skills 投顾SOP', 'AI 小顾嵌入版', '私有化 Agent 实验室'].map(
                    (opt, i) => (
                      <label
                        key={i}
                        className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-blue-50/50"
                      >
                        <input
                          type="checkbox"
                          defaultChecked={i === 0 || i === 1}
                          className="rounded text-blue-600"
                        />
                        <span className="text-slate-800">{opt}</span>
                      </label>
                    )
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-98 transition-all"
                >
                  提交申请并获取接入文档
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
