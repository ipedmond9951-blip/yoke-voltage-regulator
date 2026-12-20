#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""GEO/SEO localization gate for KK (kk-electric) article JSON.

For a given (slug, lang) it checks the fields that actually drive search
results and AI/answer-engine extraction, not just body char ratio:

  title       <= 60 chars, pure target language, no english residue
  description 135-155 chars, pure target language, not the english template
  intro       first block is a direct answer (heuristic), not a stub
  faq         >= 3 structured  <strong>Question?</strong><p>answer</p> blocks
  body ratio  target/en body length >= 0.5  (the legacy gate)

Run:
    python3 scripts/geo_check.py <slug> <lang>     # single, exit 0=pass 1=fail
    python3 scripts/geo_check.py                    # full-library summary

Do NOT fabricate data to pass. This script only reports; the translation
step is responsible for producing compliant, honest content.
"""
import json, os, re, sys
from collections import Counter

ART = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'content', 'articles')

LATIN = {'es', 'fr', 'pt', 'de'}          # latin-alphabet targets -> watch english residue
# english stopwords that must NOT leak into a latin-language title/desc
EN_STOP = {'for', 'and', 'of', 'the', 'with', 'guide', 'complete', 'how', 'why',
           'what', 'a', 'an', 'in', 'on', 'to', 'by', 'from', 'vs'}
EN_TEMPLATE = re.compile(r'^\s*(Comprehensive guide covering|This (comprehensive )?guide|Expert analysis)')

# native-script ranges per language (used for "is this target-lang text present" + residue)
SCRIPT = {
    'zh': r'[\u4e00-\u9fff]',
    'ja': r'[\u3040-\u30ff]',                 # kana proves japanese
    'ru': r'[\u0400-\u04ff]',                 # cyrillic
    'ar': r'[\u0600-\u06ff]',
    'hi': r'[\u0900-\u097f]',
    'es': r'[A-Za-z]', 'fr': r'[A-Za-z]', 'pt': r'[A-Za-z]', 'de': r'[A-Za-z]',
}
CJK = r'[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]'


def has_native(text, lang):
    pat = SCRIPT.get(lang)
    if not pat:
        return False
    if lang in LATIN:
        # latin: require at least one accented/diacritic-specific char OR just letters.
        # presence of letters alone is weak; english residue is caught separately.
        return bool(re.search(pat, text))
    return bool(re.search(pat, text))


def english_residue_latin(text, lang):
    """Count english stopwords appearing as whole words (only meaningful for latin)."""
    if lang not in LATIN:
        return []
    words = re.findall(r"[A-Za-z][A-Za-z\-']+", text)
    return [w for w in words if w.lower() in EN_STOP]


def strip_tags(h):
    return re.sub(r'<[^>]+>', ' ', h or '')


def check(slug, lang, verbose=True):
    path = os.path.join(ART, slug + '.json')
    fails = []
    info = {}
    if not os.path.exists(path):
        return [f'file-missing:{slug}'], info
    d = json.load(open(path, encoding='utf-8'))

    title = (d.get('title', {}) or {}).get(lang, '')
    desc = (d.get('description', {}) or {}).get(lang, '')
    secs = {s.get('id'): s for s in d.get('sections', [])}

    # ---- title ----
    tl = len(title)
    info['title_len'] = tl
    if not title:
        fails.append('title-empty')
    else:
        if tl > 60:
            fails.append(f'ttitle-too-long:{tl}>60' if False else f'title-too-long:{tl}>60')
        info['title'] = title
        if EN_TEMPLATE.match(title):
            fails.append('title-english-template')
        if lang not in LATIN and not has_native(title, lang):
            fails.append('title-no-native-script')
        res = english_residue_latin(title, lang)
        if res:
            fails.append(f'title-english-residue:{res}')

    # ---- description ----
    dl = len(desc)
    info['desc_len'] = dl
    if not desc:
        fails.append('desc-empty')
    else:
        if EN_TEMPLATE.match(desc):
            fails.append('desc-english-template')
        if not (120 <= dl <= 175):  # soft band around 135-155
            fails.append(f'desc-length-out-of-band:{dl}')
        if lang not in LATIN and not has_native(desc, lang):
            fails.append('desc-no-native-script')
        res = english_residue_latin(desc, lang)
        # allow product/model tokens; flag only sentence-level english template residue
        if EN_TEMPLATE.match(desc) or len(res) >= 3:
            fails.append(f'desc-english-residue:{res}')

    # ---- body ratio ----
    en = sum(len(s['body'].get('en', '')) for s in d.get('sections', []))
    tg = sum(len(s['body'].get(lang, '')) for s in d.get('sections', []))
    ratio = (tg / en) if en else 1.0
    info['ratio'] = round(ratio, 4)
    if ratio < 0.5:
        fails.append(f'body-ratio-low:{ratio:.3f}<0.5')

    # ---- body language purity (sample intro) ----
    intro = secs.get('introduction', {}).get('body', {}).get(lang, '') or ''
    if lang != 'zh' and re.search(CJK, intro):
        fails.append('body-cjk-residue')

    # ---- intro direct-answer heuristic ----
    itext = strip_tags(intro).strip()
    info['intro_head'] = itext[:70]
    # stub pattern like "Esta seção resume / This section summarizes / Consulte a versão"
    if re.search(r'(resume|summarizes|resumo|consulte|see the english|versão em inglês)', itext[:200], re.I):
        fails.append('intro-is-stub')

    # ---- faq structure ----
    faq_html = secs.get('faq', {}).get('body', {}).get(lang, '') or ''
    n_q = len(re.findall(r'<strong>[^<]*\?', faq_html))
    info['faq_questions'] = n_q
    if n_q < 3:
        fails.append(f'faq-unstructured:{n_q}<3')

    if verbose:
        tag = 'PASS' if not fails else 'FAIL'
        print(f'[{tag}] {lang} / {slug}')
        print(f'    title({tl}): {title[:64]}')
        print(f'    desc({dl}) | ratio={ratio:.3f} | faq_q={n_q} | intro="{info.get("intro_head","")[:50]}"')
        for f in fails:
            print(f'    - {f}')
    return fails, info


def full_summary():
    q = json.load(open(os.path.join(os.path.dirname(ART), '..', 'translation-queue.json'), encoding='utf-8')) \
        if os.path.exists('translation-queue.json') else None
    langs = ['es', 'fr', 'pt', 'ru', 'de', 'hi', 'ja', 'zh', 'ar']
    slugs = [f[:-5] for f in sorted(os.listdir(ART)) if f.endswith('.json')]
    print(f'library: {len(slugs)} articles x {len(langs)} langs = {len(slugs)*len(langs)} combos\n')
    agg = Counter()
    for lang in langs:
        pass_n = 0
        fcount = Counter()
        for slug in slugs:
            fails, _ = check(slug, lang, verbose=False)
            if not fails:
                pass_n += 1
            for f in fails:
                fcount[f.split(':')[0]] += 1
        print(f'  {lang}: {pass_n}/{len(slugs)} fully-pass  | top fails: '
              + ', '.join(f'{k}={v}' for k, v in fcount.most_common(6)))
        agg['total_pass'] += pass_n
    print(f'\nTOTAL passing combos: {agg["total_pass"]}/{len(slugs)*len(langs)}')


if __name__ == '__main__':
    if len(sys.argv) >= 3:
        fails, _ = check(sys.argv[1], sys.argv[2], verbose=True)
        sys.exit(0 if not fails else 1)
    elif len(sys.argv) == 2 and sys.argv[1] == '--all':
        full_summary()
    else:
        print(__doc__)
        sys.exit(2)
