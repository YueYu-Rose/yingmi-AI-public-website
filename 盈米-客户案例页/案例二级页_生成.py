# -*- coding: utf-8 -*-
"""
案例二级页生成器（验证版）
读取字段 JSON，套用模板生成标准二级案例页 HTML。

用法：
  python 案例二级页_生成.py [字段JSON] [输出HTML]
  默认：fields_xiaogu.json -> 案例二级页_且慢_生成版.html
"""
import io, json, sys

TEMPLATE = r"F:\WorkBuddy\MyFiles\案例二级页_template.html"

REQUIRED = ["CATEGORY", "CLIENT_NAME", "TITLE", "INTRO",
            "METRIC1_NUM", "METRIC1_LABEL", "METRIC2_NUM", "METRIC2_LABEL", "STATUS"]


def render(fields: dict, out_path: str) -> str:
    tpl = io.open(TEMPLATE, encoding="utf-8").read()
    missing = [k for k in REQUIRED if k not in fields]
    if missing:
        raise ValueError("缺少字段：" + ", ".join(missing))
    # 占位符替换
    for k, v in fields.items():
        tpl = tpl.replace("{{%s}}" % k, str(v))
    # 检查残留占位符
    remain = tpl.count("{{")
    if remain:
        raise ValueError("模板仍有 %d 处未替换占位符" % remain)
    io.open(out_path, "w", encoding="utf-8").write(tpl)
    return out_path


if __name__ == "__main__":
    src = sys.argv[1] if len(sys.argv) > 1 else r"F:\WorkBuddy\MyFiles\fields_xiaogu.json"
    out = sys.argv[2] if len(sys.argv) > 2 else r"F:\WorkBuddy\MyFiles\案例二级页_且慢_生成版.html"
    fields = json.load(io.open(src, encoding="utf-8"))
    path = render(fields, out)
    print("生成成功 ->", path)
