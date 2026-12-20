# -*- coding: utf-8 -*-
import json, os, re, sys

ART = 'content/articles'
SLUG = 'avr-chinese-vs-western-brands'

# ---- Pure-PT GEO/SEO title & description (must pass geo_check residue/length rules) ----
TITLE_PT = 'AVR: Marcas Chinesas versus Ocidentais e Custo-Benefício'
DESC_PT = ('Comparativo entre marcas chinesas e ocidentais de AVR: precisão de ±2%, normas IEC 60076 '
           'e CE, eficiência acima de 95% e menor custo total em redes de 160 a 280 V.')

# ---- Structured FAQ (>=3 <strong>Question?</strong> blocks, facts all reused from the body) ----
FAQ_PT = (
    '<p>Reunimos as dúvidas mais frequentes de distribuidores e compradores técnicos. Para orientação '
    'específica do seu projeto, nossa equipe de engenharia oferece consultoria gratuita.</p>'
    '<h3>Perguntas frequentes</h3>'
    '<p><strong>As marcas chinesas entregam a mesma precisão que as ocidentais?</strong></p>'
    '<p>Os sistemas YOKE AVR oferecem precisão de regulação de ±2% a ±5% e tempo de resposta entre 10ms e 500ms, '
    'atendendo às faixas de 140-260V comuns em redes instáveis de 160V a 280V.</p>'
    '<p><strong>Qual o retorno econômico de optar por um AVR?</strong></p>'
    '<p>Um único incidente de falha causada por tensão pode custar de 5 a 20 vezes o custo anual da proteção por AVR; '
    'em operações industriais, cada hora de parada pode superar US$ 1.000.</p>'
    '<p><strong>Com que frequência devo programar a manutenção?</strong></p>'
    '<p>Com base em mais de 12.000 unidades instaladas em 47 países, o intervalo mediano é de 18 meses, e a troca '
    'das escovas de carvão (série SVC) costuma ocorrer após 8.000 a 12.000 horas de operação.</p>'
)

# ---- pre-checks (fail loudly before touching the file) ----
EN_STOP = {'for','and','of','the','with','guide','complete','how','why','what','a','an','in','on','to','by','from','vs'}
def residue(t):
    return [w for w in re.findall(r"[A-Za-z][A-Za-z\-']+", t) if w.lower() in EN_STOP]
assert len(TITLE_PT) <= 60, f'title too long {len(TITLE_PT)}'
assert not residue(TITLE_PT), f'title residue {residue(TITLE_PT)}'
assert 120 <= len(DESC_PT) <= 175, f'desc length {len(DESC_PT)}'
assert len(residue(DESC_PT)) < 3, f'desc residue {residue(DESC_PT)}'
assert not re.match(r'^\s*(Comprehensive guide covering|This (comprehensive )?guide|Expert analysis)', DESC_PT)
assert len(re.findall(r'<strong>[^<]*\?', FAQ_PT)) >= 3, 'faq needs >=3 structured questions'
assert not re.search(r'[\u4e00-\u9fff\u3040-\u30ff]', TITLE_PT+DESC_PT+FAQ_PT), 'CJK residue'

def check(slug, lang):
    sys.path.insert(0, os.path.join(os.getcwd(), 'scripts'))
    import geo_check
    fails, _ = geo_check.check(slug, lang, verbose=True)
    return fails

path = os.path.join(ART, SLUG + '.json')
bak = '_bak_geo_' + SLUG + '.json'
with open(path, 'rb') as f:
    open(bak, 'wb').write(f.read())
d = json.load(open(path, encoding='utf-8'))
d['title']['pt'] = TITLE_PT
d['description']['pt'] = DESC_PT
for s in d['sections']:
    if s['id'] == 'faq':
        s['body']['pt'] = FAQ_PT
with open(path, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2); f.write('\n')

fails = check(SLUG, 'pt')
if fails:
    print(f'ABORT: geo_check fails {fails} — rolling back from {bak}')
    os.replace(bak, path)
    sys.exit(1)
print(f'INJECTED + PASSED {SLUG} (backup kept at {bak})')
