# -*- coding: utf-8 -*-
"""
将蓝色无衬线版 MCP 工具详情页，转换为橙色「余悦设计」版（以 AnalyzeFamilyMembers.html 为模板源）。
保留每页真实内容（工具名/代码名/描述/场景/在线体验/上下页），并按大分类色上色。
用法：python _build_orange.py            # 仅跑 pilot
      python _build_orange.py --all      # 批量覆盖 68 个蓝色页
"""
import os, re, json, sys

DETAIL_DIR = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(DETAIL_DIR, "AnalyzeFamilyMembers.html")

# 五大分类配色（来源：盈米MCP_工具清单 文件夹版 data-bg）
PALETTES = {
    "金融数据": dict(main="#B04B49", soft="#f6e9e8", dot="#7d2f2e", aud_border="#e8cfce",
                   aud_text="#7d2f2e", eyebrow_text="#ffffff",
                   glow="rgba(176,75,73,.30)", glow_end="rgba(176,75,73,0)"),
    "投研服务": dict(main="#1C1B1B", soft="#ededed", dot="#9a9a9a", aud_border="#dcdcdc",
                   aud_text="#444444", eyebrow_text="#ffffff",
                   glow="rgba(28,27,27,.20)", glow_end="rgba(28,27,27,0)"),
    "通用服务": dict(main="#C8E7FA", soft="#eef6fd", dot="#5b9fd6", aud_border="#d6e8f6",
                   aud_text="#3a6b8a", eyebrow_text="#1C1B1B",
                   glow="rgba(200,231,250,.42)", glow_end="rgba(200,231,250,0)"),
    "投顾服务": dict(main="#ACCBDD", soft="#e8f1f8", dot="#4a7fa0", aud_border="#d3e2ee",
                   aud_text="#3a6076", eyebrow_text="#1C1B1B",
                   glow="rgba(172,203,221,.42)", glow_end="rgba(172,203,221,0)"),
    "投顾内容": dict(main="#F3F0EF", soft="#faf9f8", dot="#b0a89f", aud_border="#e8e4df",
                   aud_text="#6b6359", eyebrow_text="#1C1B1B",
                   glow="rgba(243,240,239,.42)", glow_end="rgba(243,240,239,0)"),
}
HEX2CAT = {"#B04B49":"金融数据","#1C1B1B":"投研服务","#C8E7FA":"通用服务",
           "#ACCBDD":"投顾服务","#F3F0EF":"投顾内容"}


def extract(src):
    def one(pat, flags=0):
        m = re.search(pat, src, flags)
        return m.group(1).strip() if m else ""
    tool = re.sub(r"<[^>]+>", "", one(r"<h1>(.*?)<span class=\"cat-tag\">", re.S))
    cat = one(r"class=\"cat-tag\">([^<]+)</span>")
    hero_desc = one(r"class=\"hero-desc\">([^<]*)</p>")
    overview_p = one(r"<h2>工具说明</h2>\s*<p>([^<]*)</p>")
    cards = re.findall(r"<div class=\"scenario-card\"><h4>(.*?)</h4><p>(.*?)</p></div>", src, re.S)
    prompts = [re.sub(r"<[^>]+>", "", p).strip()
               for p in re.findall(r"class=\"try-btn\"[^>]*>(.*?)</button>", src, re.S)]
    ans_m = re.search(r"class=\"example-box\">.*?class=\"example-a\">(.*?)</div>", src, re.S)
    answer = re.sub(r"<[^>]+>", "", ans_m.group(1)).strip() if ans_m else ""
    pn_m = re.search(r"class=\"prev-next-inner\">(.*?)</div>\s*</div>", src, re.S)
    links = re.findall(r"<a href=\"([^\"]+)\">(.*?)</a>", pn_m.group(1), re.S) if pn_m else []
    parsed = []
    for href, body in links:
        t = re.search(r"pn-title\">([^<]+)", body)
        parsed.append((href, t.group(1) if t else ""))
    prev = parsed[0] if len(parsed) > 0 else ("#", "")
    nxt = parsed[1] if len(parsed) > 1 else ("#", "")
    return dict(tool=tool, cat=cat, hero_desc=hero_desc, overview_p=overview_p,
                cards=cards, prompts=prompts, answer=answer, prev=prev, nxt=nxt)


def build(src_path):
    ref = open(REF, encoding="utf-8").read()
    c = extract(open(src_path, encoding="utf-8").read())
    code = os.path.splitext(os.path.basename(src_path))[0]
    cat = c["cat"] or HEX2CAT.get(re.search(r"--cat-bg:(#\w+)", open(src_path, encoding="utf-8").read()).group(1), "投顾服务")
    p = PALETTES.get(cat, PALETTES["投顾服务"])

    cards_html = "\n".join(
        f'<article class="scenario-card"><div class="scenario-no">{i:02d}</div>'
        f'<h3>{t}</h3><p>{d}</p></article>' for i, (t, d) in enumerate(c["cards"], 1))
    flow_html = (f'<div class="flow-step"><b>01 · 理解需求</b>'
                 f'<span>AI 识别用户关于{c["tool"]}的分析需求。</span></div>'
                 f'<div class="flow-arrow">→</div>'
                 f'<div class="flow-step"><b>02 · 调用工具</b>'
                 f'<span>通过标准 MCP 接口调用 {code}。</span></div>'
                 f'<div class="flow-arrow">→</div>'
                 f'<div class="flow-step"><b>03 · 生成洞察</b>'
                 f'<span>返回结构化分析结果，供对话、报告与服务流程使用。</span></div>')
    prompts_html = "\n".join(f'<button class="prompt-btn">{q}</button>' for q in c["prompts"]) or \
        '<button class="prompt-btn">请帮我查询一下这个工具</button>'
    prevnext_html = (f'<nav class="pn" aria-label="相邻工具">'
                     f'<a href="{c["prev"][0]}"><small>← 上一个工具</small><b>{c["prev"][1]}</b></a>'
                     f'<a href="{c["nxt"][0]}"><small>下一个工具 →</small><b>{c["nxt"][1]}</b></a></nav>')
    answers_obj = json.dumps({q: c["answer"] for q in c["prompts"]}, ensure_ascii=False)

    repl = [
        ("家庭结构分析 · 盈米 MCP", f'{c["tool"]} · 盈米 MCP'),
        ("盈米 MCP 家庭结构分析工具详情页", f'盈米 MCP {c["tool"]}工具详情页'),
        ('<a href="../盈米MCP_产品介绍页/盈米MCP_统一可分享版.html#tools/all">工具清单</a><i>/</i><b>投顾服务</b>',
         f'<a href="../盈米MCP_产品介绍页/盈米MCP_统一可分享版.html#tools/all">工具清单</a><i>/</i><b>{cat}</b>'),
        ('<div class="eyebrow">投顾服务</div>', f'<div class="eyebrow">{cat}</div>'),
        ("<h1>家庭结构分析</h1>", f'<h1>{c["tool"]}</h1>'),
        ("<div class=\"tool-code\">AnalyzeFamilyMembers</div>", f'<div class="tool-code">{code}</div>'),
        ("<p class=\"hero-desc\">识别家庭成员结构及所处生命周期阶段特征，为投顾对话、财富管理与个性化服务提供更准确的家庭画像基础。</p>",
         f'<p class="hero-desc">{c["hero_desc"]}</p>'),
        ("<p class=\"lead\">家庭结构分析主要用于识别家庭成员结构及所处生命周期阶段特征。通过该工具，AI 应用可在投研、投顾或财富管理等场景中快速获取所需的基金数据与洞察，提升信息处理效率与决策质量。</p>",
         f'<p class="lead">{c["overview_p"]}</p>'),
        ('<div class="scenario-grid"><article class="scenario-card"><div class="scenario-no">01</div><h3>批量查询与对比</h3><p>在需要同时了解多只产品或策略的家庭结构分析时，快速完成批量数据召回与横向对比。</p></article><article class="scenario-card"><div class="scenario-no">02</div><h3>投研分析与报告生成</h3><p>研究员可将该工具嵌入分析工作流，自动获取家庭结构分析并生成研究底稿或可视化报告。</p></article><article class="scenario-card"><div class="scenario-no">03</div><h3>投顾对话与个性化服务</h3><p>在智能投顾对话中，根据用户提问实时调用家庭结构分析，为客户提供精准、专业的数据支撑。</p></article></div>',
         f'<div class="scenario-grid">{cards_html}</div>'),
        ("通过标准 MCP 接口调用 AnalyzeFamilyMembers。", f"通过标准 MCP 接口调用 {code}。"),
        ('<button class="prompt-btn">请帮我查询一下家庭结构分析</button><button class="prompt-btn">请帮我解读一下这个工具的返回结果</button><button class="prompt-btn">这个工具适合在什么业务场景中使用？</button>',
         prompts_html),
        ('<nav class="pn" aria-label="相邻工具"><a href="./AnalyzeInvestmentPerformance.html"><small>← 上一个工具</small><b>投资方案表现分析</b></a><a href="./AnalyzeCashFlow.html"><small>下一个工具 →</small><b>现金流分析与财务规划</b></a></nav>',
         prevnext_html),
        # 分类色令牌
        ("--category:#b9d8b6", f'--category:{p["main"]}'),
        ("--category-soft:#eaf4e8", f'--category-soft:{p["soft"]}'),
        ("color:#1c331f", f'color:{p["eyebrow_text"]}'),
        ("#527d55", p["dot"]),
        ("#dce8dc", p["aud_border"]),
        ("#3f6242", p["aud_text"]),
        ("rgba(185,216,182,.42)", p["glow"]),
        ("rgba(185,216,182,0)", p["glow_end"]),
        ("'#B9D8B6'", f"'{p['main']}'"),
    ]
    out = ref
    for old, new in repl:
        if old not in out:
            print(f"  [WARN] 未命中替换: {old[:40]}")
        out = out.replace(old, new)
    out = re.sub(r"const answers=\{.*?\};", f"const answers={answers_obj};", out, flags=re.S)

    # 校验残留
    for token in ["家庭结构分析", "AnalyzeFamilyMembers", "#b9d8b6", "#1c331f",
                  "#527d55", "#dce8dc", "#3f6242", "185,216,182", "'#B9D8B6'"]:
        if token in out:
            print(f"  [ERROR] 残留未替换: {token}")
    return out


if __name__ == "__main__":
    import glob
    if "--all" in sys.argv:
        files = [os.path.basename(x) for x in glob.glob(os.path.join(DETAIL_DIR, "*.html"))]
        files = [f for f in files if f not in ("AnalyzeFamilyMembers.html", "index.html", "_build_orange.py")
                  and "pilot" not in f and "橙色版" not in f]
        for f in files:
            out = build(os.path.join(DETAIL_DIR, f))
            open(os.path.join(DETAIL_DIR, f), "w", encoding="utf-8").write(out)
            print("已覆盖:", f)
    else:
        pilot = "AnalyzeAssetLiability.html"
        out = build(os.path.join(DETAIL_DIR, pilot))
        dst = os.path.join(DETAIL_DIR, "AnalyzeAssetLiability_橙色版_pilot.html")
        open(dst, "w", encoding="utf-8").write(out)
        print("Pilot 已生成:", dst)
