#!/usr/bin/env python3
"""薄语言正文 stub 合规化重写。

问题（交接单 §1.4）：非英语言的正文占位 stub 是多语言混杂模板句
（日语 stub 混中文、法语 stub 混英文 slug 原文等）。

处理：对每篇文章，若某语言正文总长 < 英文的 50%（与 isArticleThinContent
同口径），则将该语言每个 section 的 body 重写为「纯目标语言」的一句话简介
（引用该语言的 section heading 与文章 title，注明完整内容见英文版）。

注意：
- 只影响薄语言 stub；已过线语言（如补齐的法语批次）ratio >= 0.5，自动跳过。
- canonical/sitemap 口径不变（仍按 thin 处理指向 /en/），本脚本只消除语言混残留。

用法：python3 scripts/fix-thin-locale-stubs.py [--dry-run]
"""
import glob
import json
import os
import sys

DRY = "--dry-run" in sys.argv

LANGS = ["zh", "es", "ar", "fr", "pt", "ru", "ja", "de", "hi"]

# 纯目标语言模板：{h}=该节 heading，{t}=文章标题
TEMPLATES = {
    "zh": "{h}。本节是{t}的相关概述，完整技术细节请参阅英文版页面。",
    "ja": "{h}。本節は「{t}」の概要説明です。完全な技術詳細は英語版をご参照ください。",
    "es": "{h}. Esta sección resume «{t}». Consulte la versión en inglés para los detalles técnicos completos.",
    "fr": "{h}. Cette section résume « {t} ». Consultez la version anglaise pour les détails techniques complets.",
    "ar": "{h}. يلخص هذا القسم «{t}». راجع النسخة الإنجليزية للتفاصيل التقنية الكاملة.",
    "pt": "{h}. Esta seção resume «{t}». Consulte a versão em inglês para os detalhes técnicos completos.",
    "ru": "{h}. В этом разделе кратко изложена тема «{t}». Полные технические детали см. в английской версии.",
    "de": "{h}. Dieser Abschnitt fasst „{t}“ zusammen. Vollständige technische Details finden Sie in der englischen Version.",
    "hi": "{h}। यह खंड «{t}» का सार प्रस्तुत करता है। पूरी तकनीकी जानकारी के लिए अंग्रेज़ी संस्करण देखें।",
}


def strip_tags(s: str) -> str:
    out, skip = [], False
    for ch in s:
        if ch == "<":
            skip = True
        elif ch == ">":
            skip = False
        elif not skip:
            out.append(ch)
    return out and "".join(out).strip() or ""


def clean_heading(s: str) -> str:
    return strip_tags(s).rstrip("。.。:：: ").strip()


def clean_title(s: str) -> str:
    return strip_tags(s).strip()


def main():
    files = sorted(glob.glob("content/articles/*.json"))
    n_files = 0
    n_langs = 0
    n_sections = 0
    for f in files:
        with open(f, encoding="utf-8") as fh:
            d = json.load(fh)
        sections = d.get("sections", [])
        en_total = sum(len(s.get("body", {}).get("en", "")) for s in sections)
        if en_total == 0:
            continue
        changed = False
        for lang in LANGS:
            loc_total = sum(len(s.get("body", {}).get(lang, "")) for s in sections)
            if loc_total / en_total >= 0.5:
                continue  # 已过线（如法语批次），不动
            n_langs += 1
            title = clean_title(d.get("title", {}).get(lang) or d["title"]["en"])
            for s in sections:
                body = s.setdefault("body", {})
                h = clean_heading(s.get("heading", {}).get(lang) or s.get("heading", {}).get("en") or title)
                body[lang] = TEMPLATES[lang].format(h=h, t=title)
                n_sections += 1
                changed = True
        if changed:
            n_files += 1
            if not DRY:
                with open(f, "w", encoding="utf-8") as fh:
                    json.dump(d, fh, ensure_ascii=False, indent=2)
                    fh.write("\n")
    verb = "[DRY-RUN] 将修改" if DRY else "已修改"
    print(f"{verb}: {n_files} 个文件 / {n_langs} 个文章-语言组合 / {n_sections} 个 section body")
    print("已过线未动的语言-文章组合自动跳过（ratio >= 0.5）")


if __name__ == "__main__":
    main()
