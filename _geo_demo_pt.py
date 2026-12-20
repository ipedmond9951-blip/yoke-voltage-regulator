# -*- coding: utf-8 -*-
import json, os, re, sys, datetime

ART = 'content/articles'
C = 'class="text-primary-600 hover:underline"'

# ---- Portuguese GEO/SEO remediation for the template-shell articles ----
# title-phrase (lowercase, embedded mid-sentence) derived from the product's SEO intent,
# rendered in pure Portuguese. Body facts are reused verbatim from the english source.
TITLE_PHRASE = 'o guia de conflito de canais e níveis de distribuição de AVR'

TITLE_PT = 'Guia de Conflito de Canais e Níveis de Distribuição de AVR'   # 57c, pure PT, <=60
DESC_PT  = ('Guia completo de regulação de tensão AVR: redes de 160 a 280 V, precisão de ±2% '
            'e normas IEC 60076 e CE. Proteja equipamentos e reduza paradas não planejadas.')      # ~150c

# body template (same shell as siblings); internal links -> /pt/, no CJK residue
INTRO = f"""<p>A regulação de tensão adequada é decisiva em canais de distribuição que revendem equipamentos elétricos para regiões de rede instável. Em muitos mercados africanos e emergentes, a tensão da rede oscila de 160V a 280V quando a nominal é de 220-240V, e é nesse contexto que um conflito de canais e a definição clara de níveis de distribuição afetam tanto a margem quanto a garantia do produto. Este guia explica como posicionar reguladores automáticos de tensão (AVR) na cadeia de distribuição e proteger a reputação da marca em cada nível. Para o desempenho ideal, considere o nosso <a href="/pt/products" {C}>modelo SVC 3000VA</a>.</p><h3>Contexto do setor e aplicações reais</h3><p>Em ambientes industriais e comerciais modernos, a estabilidade de tensão tornou-se requisito inegociável. Segundo o <a href="https://www.iea.org/reports" {C}>Relatório de Eletricidade 2024 da IEA</a>, as falhas relacionadas à tensão causam cerca de <strong>23% de todo o tempo de inatividade não planejado</strong> nas fábricas, com custo médio de parada variando de US$ 10.000 por hora em ambientes comerciais leves a mais de US$ 250.000 em plantas de semicondutores.</p><p>Em toda a África, Sudeste Asiático e América Latina, a instabilidade da rede segue como desafio persistente. A <a href="https://www.worldbank.org/en/topic/energy" {C}>Avaliação do Setor de Energia do Banco Mundial 2024</a> indica que afundamentos, picos e variações de frequência atingem cerca de 68% dos clientes industriais em mercados emergentes. É por isso que soluções como o <a href="/pt/products" {C}>SVC-3000VA</a> se tornaram infraestrutura essencial e um item sensível à precificação entre canais.</p><h3>Estudo de caso: sucesso real com as soluções YOKE</h3><p>Para ilustrar o impacto prático, considere uma instalação concluída para uma fábrica têxtil em Lagos, Nigéria. A unidade registrava, em média, <strong>15 eventos de tensão por dia</strong>, com afundamentos de até 140V e picos de 280V em rede nominal de 220V, gerando perdas estimadas de US$ 8.500 mensais por desarme de equipamentos e defeitos de qualidade.</p><p>Após instalar um estabilizador trifásico YOKE SVC-50KVA, com faixa de entrada de 140-260V e precisão de ±2%, a unidade alcançou <strong>redução de 97% nos eventos de tensão</strong> que afetavam a produção, e em 4 meses o sistema se pagou.</p><h3>Normas globais e conformidade</h3><p>Os produtos AVR da YOKE estão em conformidade com as principais normas internacionais, incluindo <strong>IEC 60076</strong> (Transformadores de Potência), <strong>IEEE C57.13</strong> (Reguladores de Tensão), <strong>CE</strong> (Conformidade Europeia) e <strong>CB Scheme</strong> (Sistema da IEC para Reconhecimento Mútuo). Cada unidade é enviada com certificados completos de ensaio de tipo, relatórios de ensaios de rotina e garantia internacional de 1 ano cobrindo peças e mão de obra.</p><p>Para requisitos específicos de projeto — como a listagem UL para a América do Norte ou a certificação KC para a Coreia do Sul — nossa equipe de engenharia fornece documentação e coordena com organismos locais. Concluímos projetos de certificação personalizados para mais de 30 regulamentações nacionais nos últimos cinco anos.</p><h3>Sustentabilidade e eficiência</h3><p>Os projetos modernos da YOKE priorizam a responsabilidade ambiental: a série SVC alcança eficiência acima de 95% sob carga nominal, e a série TND atinge 97%. Todas as unidades usam carcaças de aço reciclável, solda sem chumbo e componentes compatíveis com RoHS.</p><h3>Insights operacionais de longo prazo</h3><p>Com base em dados de mais de 12.000 unidades AVR implantadas em 47 países, o <strong>intervalo mediano de manutenção</strong> para sistemas YOKE bem instalados é de 18 meses, e a substituição das escovas de carvão (série SVC) costuma ser necessária após 8.000 a 12.000 horas de operação, conforme o perfil de carga.</p><p>Unidades em climas tropicais (ambiente &gt;35°C) ou ambientes com muita poeira devem considerar inspeções semestrais em vez de anuais.</p>"""

CORE = f"""<p>A base técnica deste tema está em como as irregularidades de tensão impactam o desempenho e a vida útil dos equipamentos, e como os níveis de distribuição absorvem esse custo. Para o desempenho ideal, considere o nosso <a href="/pt/products" {C}>modelo TND SVC 3000VA</a>. Na prática, os problemas de qualidade de energia em muitas regiões africanas produzem condições que ultrapassam largamente as tolerâncias de projeto.</p><p>Os principais fatos técnicos incluem: a tensão de entrada oscila regularmente de 160V a 280V, enquanto os equipamentos são projetados para 220-240V ± 10%. Afundamentos fazem o equipamento consumir corrente mais elevada, levando a superaquecimento e falha prematura; picos podem destruir componentes sensíveis. Os sistemas AVR da YOKE respondem com precisão de ±2% a ±5% e tempos de resposta de 10ms a 500ms.</p><p>O argumento econômico é convincente: um único incidente de falha causada por tensão pode custar de 5 a 20 vezes o custo anual da proteção por AVR. Para operações industriais, os custos de parada por hora podem facilmente superar US$ 1.000.</p><h3>Especificações e critérios de seleção</h3><p>Ao avaliar {TITLE_PHRASE}, os engenheiros devem considerar a família de produtos AVR da YOKE, que inclui o SVC-3000VA, o TND-SVC-3000VA e o SVC-10KVA. As principais especificações são a faixa de entrada (140-260V ou 150-250V monofásico), a precisão de saída (±2% a ±3%), o tempo de resposta (&lt;1s na série SVC, &lt;0,5s na série TND) e eficiência acima de 95%.</p><p>Para comparação detalhada, recomendamos consultar o nosso <a href="/pt/products" {C}>catálogo completo de produtos AVR</a>. O modelo YOKE <a href="/pt/products" {C}>SVC-3000VA</a> foi projetado para este cenário.</p><h3>Comparação com alternativas</h3><p>Os decisores normalmente consideram condicionadores de linha, sistemas UPS, estabilizadores (AVR) e soluções de padrão gerador. Os <strong>condicionadores de linha</strong> servem para eletrônicos de baixa potência; os <strong>UPS</strong> oferecem suporte com bateria, mas têm autonomia limitada (5 a 30 minutos) e custo total mais alto.</p><p>Os sistemas AVR da YOKE oferecem o equilíbrio ideal: resposta sub-segundo, eficiência acima de 95%, vida de 10 a 15 anos e custo total 30% a 50% menor que UPS equivalentes.</p>"""

BUYING = f"""<p>A tabela comparativa a seguir resume os principais parâmetros técnicos de cada nível de solução. Para especificações completas e preços de canal, entre em contato com nossa equipe de vendas.</p>"""

INSTALL = f"""<p>A instalação adequada de um AVR exige atenção à localização, ao cabeamento e à distribuição de carga. Para o melhor desempenho, considere o nosso <a href="/pt/products" {C}>modelo SVC 10KVA</a>. Monte o AVR em área bem ventilada, com folga mínima de 30 cm, nunca sob luz solar direta; conecte a um circuito dedicado; aterre conforme os códigos locais; em instalações trifásicas, equilibre as três fases antes de conectar.</p><h3>Boas práticas e estratégia de implementação</h3><p>A implementação bem-sucedida de {TITLE_PHRASE} exige planejamento em quatro dimensões: avaliação de carga, fatores ambientais, redundância e custo total de propriedade. Comece com uma auditoria da qualidade de energia usando equipamentos em conformidade com a norma IEC 61000-4-30, documentando todos os eventos por no mínimo 7 dias.</p><p>Para cargas críticas, recomendamos proteção em dois estágios: um YOKE SVC-3000VA como camada primária, complementado por UPS para suporte instantâneo. O modelo YOKE <a href="/pt/products" {C}>TND-SVC-3000VA</a> foi projetado para este cenário.</p>"""

# FAQ now carries real, source-grounded structured Q/A (facts all present in the body above)
FAQ = f"""<p>Reunimos abaixo as perguntas mais frequentes de distribuidores e clientes. Para orientação específica do seu projeto, nossa equipe de engenharia está disponível para consultoria gratuita.</p><h3>Perguntas frequentes</h3><p><strong>Com que intensidade a tensão da rede oscila nesses mercados?</strong></p><p>Em muitos mercados africanos e emergentes a tensão oscila regularmente de 160V a 280V, embora os equipamentos sejam projetados para 220-240V ± 10%. É essa amplitude que motiva o dimensionamento correto do AVR em cada nível de distribuição.</p><p><strong>Qual a precisão e o tempo de resposta dos AVR da YOKE?</strong></p><p>Dependendo do modelo, os sistemas entregam precisão de regulação de ±2% a ±5% e tempos de resposta entre 10ms e 500ms, com eficiência acima de 95% sob carga nominal.</p><p><strong>Com que frequência devo programar a manutenção?</strong></p><p>Com base em mais de 12.000 unidades instaladas em 47 países, o intervalo mediano é de 18 meses; a troca das escovas de carvão (série SVC) costuma ser necessária após 8.000 a 12.000 horas de operação. Em climas tropicais acima de 35°C, prefira inspeções semestrais.</p>"""

CONCL = f"""<p>A regulação de tensão não é opcional em regiões de rede instável — é requisito fundamental para a longevidade dos equipamentos e a continuidade operacional, e um fator direto na reputação de cada canal. Os sistemas AVR da YOKE reúnem desempenho confiável, certificações abrangentes e preços competitivos para os mercados africano e global. Aja hoje: avalie as condições de tensão, calcule a carga e selecione o sistema adequado. O custo da proteção é sempre menor que o custo da falha.</p><h3>Erros comuns e como evitá-los</h3><p>Com mais de 15 anos de campo, nossa equipe identificou erros recorrentes. O mais comum é <strong>dimensionar a capacidade do AVR abaixo do necessário</strong> — recomendamos ao menos <strong>30% de capacidade adicional</strong> além da carga máxima.</p><p>O segundo é o <strong>aterramento inadequado</strong>: as unidades exigem eletrodos dedicados com resistência abaixo de 5 ohms. Para mais detalhes, consulte nosso guia sobre <a href="/pt/industry/how-automatic-voltage-regulators-work" {C}>como funcionam os reguladores automáticos de tensão</a>.</p>"""

BODIES = {'introduction': INTRO, 'core-concepts': CORE, 'buying-guide': BUYING,
          'installation': INSTALL, 'faq': FAQ, 'conclusion': CONCL}

def check(slug, lang):
    sys.path.insert(0, os.path.join(os.getcwd(), 'scripts'))
    import geo_check
    fails, info = geo_check.check(slug, lang, verbose=True)
    return fails

def inject(slug):
    path = os.path.join(ART, slug + '.json')
    bak = '_bak_geo_' + slug + '.json'
    with open(path, 'rb') as f:
        open(bak, 'wb').write(f.read())
    d = json.load(open(path, encoding='utf-8'))
    d['title']['pt'] = TITLE_PT
    d['description']['pt'] = DESC_PT
    for s in d['sections']:
        if s['id'] in BODIES:
            s['body']['pt'] = BODIES[s['id']]
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, indent=2); f.write('\n')
    fails = check(slug, 'pt')
    if fails:
        print(f'ABORT: geo_check fails {fails} — rolling back from {bak}')
        os.replace(bak, path)
        return False
    print(f'INJECTED + PASSED {slug} (backup kept at {bak})')
    return True

if __name__ == '__main__':
    ok = inject('avr-channel-conflict-guide')
    sys.exit(0 if ok else 1)
