'use client'
import { type Locale, t } from '@/i18n'
interface ProductsContentSectionProps { locale: Locale }
const content = {
  en: {
    title: 'How to Select the Right AVR',
    selectionGuide: `Choosing the correct automatic voltage regulator (AVR) for your equipment is critical for protection and longevity. In African markets, voltage fluctuations ranging from 160V to 280V are common, making voltage regulation essential for sensitive equipment.

For single-phase applications (homes, offices, shops), the SVC series stabilizer is recommended with capacity based on total load. For three-phase industrial applications (factories, hospitals, data centers), the TND series or TSD series three-phase regulators provide balanced voltage correction across all phases.

When selecting AVR capacity, calculate the total wattage of all equipment to be connected, then multiply by 1.2 to account for surge currents. For inductive loads like motors and compressors, use 2-3x the running wattage to handle starting currents.`,
    qualityTitle: 'Quality Assurance & Certifications',
    qualityText: `Every YOKE AVR undergoes rigorous testing before shipment. Our products are CE and CB certified, meeting international safety and performance standards. We provide full technical documentation including test reports, user manuals, and certification copies.

Our manufacturing facilities are ISO 9001:2015 certified. For African markets, our products meet relevant standards including SABS (South Africa) requirements. We offer 2-year warranty on all AVR units with dedicated after-sales support.`,
    shippingTitle: 'Shipping to Africa',
    shippingText: `YOKE ships AVR units from our manufacturing facilities in China to major African ports including Durban (South Africa), Beira (Mozambique), and Harare (Zimbabwe) via established sea freight routes.

Standard lead time is 20-30 days from order confirmation to port arrival. For urgent requirements, air freight options are available. We handle all export documentation including Bill of Lading, Commercial Invoice, and Certificate of Origin.

Our packaging is designed for African logistics: inner foam protection, outer reinforced cartons, and palletized loading for efficient container utilization.`,
    applicationsTitle: 'Applications by Industry',
    constructionText: `Industrial: CNC machines, robotic welding arms, laser cutting equipment, and automated production lines. YOKE three-phase AVR units provide stable voltage for precision manufacturing.`,
    miningText: `Mining: Conveyor belt motor controls, crusher installations, ventilation systems, and underground pumping equipment. Mining operations in Zambia and South Africa require stable voltage to protect expensive equipment from power quality issues.`,
    solarText: `Solar Energy: Inverter systems, battery charging equipment, and solar pump controllers. YOKE AVR units protect sensitive electronics from voltage variations common in off-grid solar installations.`,
  },
  zh: {
    title: '如何选择合适的稳压器',
    selectionGuide: `为您的设备选择正确的自动电压稳压器（AVR）对保护设备正常运行和延长使用寿命至关重要。在非洲市场，电压波动范围通常在160V至280V之间，使电压调节成为敏感设备的必要保护。

对于单相应用（家庭、办公室、商店），推荐使用SVC系列稳压器，容量根据总负载计算。对于三相工业应用（工厂、医院、数据中心），TND系列或TSD系列三相调节器可在所有相之间提供均衡的电压校正。

选择AVR容量时，计算所有连接设备的总瓦特数，然后乘以1.2以考虑涌流。对于电机和压缩机等感性负载，使用运行瓦特数的2-3倍来处理启动电流。`,
    qualityTitle: '质量保证与认证',
    qualityText: `每台YOKE稳压器在装运前都经过严格测试。我们的产品已获得CE和CB认证，符合国际安全和性能标准。我们提供完整的技术文档，包括测试报告、用户手册和认证副本。

我们的制造设施已获得ISO 9001:2015认证。对于非洲市场，我们的产品符合相关标准要求。所有AVR设备提供2年质保和专门的售后服务。`,
    shippingTitle: '非洲航运',
    shippingText: `YOKE从中国制造工厂向主要非洲港口发货，包括德班（南非）、贝拉（莫桑比克）和哈拉雷（津巴布韦）。

从订单确认到港口到达的标准交货期为20-30天。对于紧急需求，可提供空运选项。我们处理所有出口文件，包括提单、商业发票和原产地证书。

我们的包装专为非洲物流设计：内部泡沫保护，外层加固纸箱，以及托盘化装载。`,
    applicationsTitle: '行业应用',
    constructionText: `工业：数控机床、机器人焊接臂、激光切割设备和自动化生产线。YOKE三相AVR设备为精密制造提供稳定电压。`,
    miningText: `采矿：输送带电机控制、破碎机安装、通风系统和地下抽水设备。赞比亚和南非的采矿作业需要稳定电压来保护昂贵设备免受电力质量问题影响。`,
    solarText: `太阳能：逆变器系统、电池充电设备和太阳能泵控制器。YOKE AVR设备保护敏感电子设备免受离网太阳能装置中常见电压变化的影响。`,
  },
  es: {
    title: 'Cómo seleccionar el AVR adecuado',
    selectionGuide: `Elegir el regulador automático de voltaje (AVR) correcto para su equipo es fundamental para la protección y durabilidad. En los mercados africanos, las fluctuaciones de voltaje entre 160V y 280V son comunes, lo que hace esencial la regulación de voltaje para equipos sensibles.

Para aplicaciones monofásicas (hogares, oficinas, tiendas), se recomienda el estabilizador de la serie SVC con capacidad basada en la carga total. Para aplicaciones industriales trifásicas (fábricas, hospitales, centros de datos), los reguladores trifásicos de la serie TND o TSD proporcionan corrección de voltaje equilibrada en todas las fases.

Al seleccionar la capacidad del AVR, calcule la potencia total de todos los equipos a conectar, luego multiplique por 1.2 para considerar las corrientes de arranque. Para cargas inductivas como motores y compresores, use 2-3 veces la potencia nominal para manejar las corrientes de inicio.`,
    qualityTitle: 'Garantía de calidad y certificaciones',
    qualityText: `Cada AVR YOKE se somete a rigurosas pruebas antes del envío. Nuestros productos están certificados CE y CB, cumpliendo estándares internacionales de seguridad y rendimiento. Proporcionamos documentación técnica completa incluyendo informes de prueba, manuales de usuario y copias de certificación.

Nuestras instalaciones de fabricación están certificadas ISO 9001:2015. Para mercados africanos, nuestros productos cumplen los estándares relevantes incluyendo requisitos SABS (Sudáfrica). Ofrecemos 2 años de garantía en todas las unidades AVR con soporte postventa dedicado.`,
    shippingTitle: 'Envío a África',
    shippingText: `YOKE envía unidades AVR desde nuestras instalaciones de fabricación en China a los principales puertos africanos incluyendo Durban (Sudáfrica), Beira (Mozambique) y Harare (Zimbabwe) a través de rutas marítimas establecidas.

El tiempo de entrega estándar es de 20-30 días desde la confirmación del pedido hasta la llegada al puerto. Para requisitos urgentes, están disponibles opciones de transporte aéreo. Gestionamos toda la documentación de exportación incluyendo Conocimiento de Embarque, Factura Comercial y Certificado de Origen.

Nuestro embalaje está diseñado para la logística africana: protección de espuma interior, cajas reforzadas exteriores y carga paletizada para utilización eficiente de contenedores.`,
    applicationsTitle: 'Aplicaciones por industria',
    constructionText: `Industrial: Máquinas CNC, brazos de soldadura robótica, equipos de corte láser y líneas de producción automatizadas. Las unidades AVR trifásicas YOKE proporcionan voltaje estable para fabricación de precisión.`,
    miningText: `Minería: Controles de motores de cintas transportadoras, instalaciones de trituradoras, sistemas de ventilación y equipos de bombeo subterráneo. Las operaciones mineras en Zambia y Sudáfrica requieren voltaje estable para proteger equipos costosos de problemas de calidad eléctrica.`,
    solarText: `Energía solar: Sistemas de inversores, equipos de carga de baterías y controladores de bombas solares. Las unidades AVR YOKE protegen la electrónica sensible de variaciones de voltaje comunes en instalaciones solares fuera de la red.`,
  },
  ar: {
    title: 'كيفية اختيار منظم الجهد المناسب',
    selectionGuide: `اختيار منظم الجهد التلقائي (AVR) الصحيح لمعداتك أمر بالغ الأهمية للحماية وطول العمر. في الأسواق الأفريقية، تتراوح تقلبات الجهد بين 160V و280V، مما يجعل تنظيم الجهد ضرورياً للمعدات الحساسة.

للتطبيقات أحادية الطور (المنازل، المكاتب، المتاجر)، يُوصى بمنظم سلسلة SVC بناءً على الحمل الإجمالي. للتطبيقات الصناعية ثلاثية الطور (المصانع، المستشفيات، مراكز البيانات)، توفر منظمات سلسلة TND أو TSD ثلاثية الطور تصحيح جهد متوازن عبر جميع الأطوار.

عند اختيار سعة AVR، احسب إجمالي واط جميع المعدات المراد توصيلها، ثم اضرب في 1.2 لمراعاة تيارات الاندفاع. للأحمال الحثية مثل المحركات والضواغط، استخدم 2-3 أضعاف واط التشغيل للتعامل مع تيارات البدء.`,
    qualityTitle: 'ضمان الجودة والشهادات',
    qualityText: `يخضع كل منظم جهد YOKE لاختبارات صارمة قبل الشحن. منتجاتنا حاصلة على شهادات CE وCB، تلبي معايير السلامة والأداء الدولية. نقدم وثائق فنية كاملة بما في ذلك تقارير الاختبار وأدلة المستخدم ونسخ الشهادات.

مرافق التصنيع لدينا حاصلة على شهادة ISO 9001:2015. للأسواق الأفريقية، تلبي منتجاتنا المعايير ذات الصلة بما في ذلك متطلبات SABS (جنوب أفريقيا). نقدم ضماناً لمدة عامين على جميع وحدات AVR مع دعم ما بعد البيع المخصص.`,
    shippingTitle: 'الشحن إلى أفريقيا',
    shippingText: `YOKE تشحن وحدات AVR من مرافق التصنيع في الصين إلى الموانئ الأفريقية الرئيسية بما في ذلك ديربان (جنوب أفريقيا)، بيرا (موزمبيق)، وهاراري (زيمبابوي) عبر طرق الشحن البحري المعتمدة.

مدة التسليم القياسية 20-30 يوماً من تأكيد الطلب حتى الوصول إلى الميناء. للمتطلبات العاجلة، تتوفر خيارات الشحن الجوي. نتولى جميع وثائق التصدير بما في ذلك بوليصة الشحن والفاتورة التجارية وشهادة المنشأ.

التعليبة مصممة للخدمات اللوجستية الأفريقية: حماية رغوية داخلية، كراتون مقوى خارجي، وتحميل على منصات للاستخدام الفعال للحاويات.`,
    applicationsTitle: 'التطبيقات حسب القطاع',
    constructionText: `الصناعة: ماكينات CNC، أذرع اللحام الآلية، معدات القطع بالليزر، وخطوط الإنتاج الآلية. وحدات AVR ثلاثية الطور YOKE توفر جهاً مستقراً للتصنيع الدقيق.`,
    miningText: `التعدين: أدوات تحكم محركات السيور الناقلة، تركيبات الكسارات، أنظمة التهوية، ومعدات الضخ تحت الأرض. عمليات التعدين في زامبيا وجنوب أفريقيا تتطلب جهاً مستقراً لحماية المعدات المكلفة من مشاكل جودة الطاقة.`,
    solarText: `الطاقة الشمسية: أنظمة العاكس، معدات شحن البطاريات، ووحدات تحكم مضخات الطاقة الشمسية. وحدات AVR YOKE تحمي الإلكترونيات الحساسة من تقلبات الجهد الشائعة في أنظمة الطاقة الشمسية خارج الشبكة.`,
  },
  fr: {
    title: 'Comment choisir le bon AVR',
    selectionGuide: `Choisir le régulateur automatique de tension (AVR) adapté à votre équipement est crucial pour la protection et la durabilité. Sur les marchés africains, les fluctuations de tension allant de 160V à 280V sont fréquentes, rendant la régulation de tension essentielle pour les équipements sensibles.

Pour les applications monophasées (maisons, bureaux, commerces), le stabilisateur de la série SVC est recommandé avec une capacité basée sur la charge totale. Pour les applications industrielles triphasées (usines, hôpitaux, centres de données), les régulateurs triphasés des séries TND ou TSD assurent une correction de tension équilibrée sur toutes les phases.

Lors du choix de la capacité de l'AVR, calculez la puissance totale de tous les équipements à connecter, puis multipliez par 1,2 pour tenir compte des courants d'appel. Pour les charges inductives comme les moteurs et compresseurs, utilisez 2 à 3 fois la puissance nominale pour gérer les courants de démarrage.`,
    qualityTitle: 'Assurance qualité et certifications',
    qualityText: `Chaque AVR YOKE subit des tests rigoureux avant expédition. Nos produits sont certifiés CE et CB, respectant les normes internationales de sécurité et de performance. Nous fournissons une documentation technique complète incluant rapports d'essai, manuels d'utilisation et copies de certification.

Nos installations de fabrication sont certifiées ISO 9001:2015. Pour les marchés africains, nos produits répondent aux normes pertinentes dont les exigences SABS (Afrique du Sud). Nous offrons 2 ans de garantie sur toutes les unités AVR avec support après-vente dédié.`,
    shippingTitle: `Expédition vers l'Afrique`,
    shippingText: `YOKE expédie les unités AVR depuis nos usines en Chine vers les principaux ports africains notamment Durban (Afrique du Sud), Beira (Mozambique) et Harare (Zimbabwe) via des routes maritimes établies.

Le délai standard est de 20 à 30 jours de la confirmation de commande à l'arrivée au port. Pour les besoins urgents, des options de transport aérien sont disponibles. Nous gérons toute la documentation d'exportation incluant le connaissement, la facture commerciale et le certificat d'origine.

Notre emballage est conçu pour la logistique africaine : protection en mousse intérieure, cartons renforcés extérieurs et chargement sur palette pour une utilisation efficace des conteneurs.`,
    applicationsTitle: 'Applications par secteur',
    constructionText: `Industrie : Machines CNC, bras de soudage robotisés, équipements de découpe laser et lignes de production automatisées. Les unités AVR triphasées YOKE assurent une tension stable pour la fabrication de précision.`,
    miningText: `Mines : Commandes de moteurs de convoyeurs, installations de concasseurs, systèmes de ventilation et équipements de pompage souterrain. Les opérations minières en Zambie et en Afrique du Sud nécessitent une tension stable pour protéger les équipements coûteux des problèmes de qualité de l'alimentation.`,
    solarText: `Énergie solaire : Systèmes d'onduleurs, équipements de charge de batteries et contrôleurs de pompes solaires. Les unités AVR YOKE protègent l'électronique sensible des variations de tension courantes dans les installations solaires hors réseau.`,
  },
  pt: {
    title: 'Como selecionar o AVR adequado',
    selectionGuide: `Escolher o regulador automático de tensão (AVR) correto para seu equipamento é fundamental para proteção e durabilidade. Nos mercados africanos, flutuações de tensão variando de 160V a 280V são comuns, tornando a regulação de tensão essencial para equipamentos sensíveis.

Para aplicações monofásicas (residências, escritórios, lojas), o estabilizador da série SVC é recomendado com capacidade baseada na carga total. Para aplicações industriais trifásicas (fábricas, hospitais, centros de dados), os reguladores trifásicos da série TND ou TSD fornecem correção de tensão equilibrada em todas as fases.

Ao selecionar a capacidade do AVR, calcule a potência total de todos os equipamentos a serem conectados, multiplique por 1,2 para considerar correntes de surto. Para cargas indutivas como motores e compressores, use 2-3 vezes a potência nominal para lidar com correntes de partida.`,
    qualityTitle: 'Garantia de qualidade e certificações',
    qualityText: `Cada AVR YOKE passa por testes rigorosos antes do embarque. Nossos produtos são certificados CE e CB, atendendo padrões internacionais de segurança e desempenho. Fornecemos documentação técnica completa incluindo relatórios de teste, manuais do usuário e cópias de certificação.

Nossas instalações de fabricação são certificadas ISO 9001:2015. Para mercados africanos, nossos produtos atendem aos padrões relevantes incluindo requisitos SABS (África do Sul). Oferecemos 2 anos de garantia em todas as unidades AVR com suporte pós-venda dedicado.`,
    shippingTitle: 'Envio para África',
    shippingText: `YOKE envia unidades AVR de nossas fábricas na China para os principais portos africanos incluindo Durban (África do Sul), Beira (Moçambique) e Harare (Zimbabwe) via rotas marítimas estabelecidas.

O prazo de entrega padrão é de 20-30 dias da confirmação do pedido até a chegada ao porto. Para requisitos urgentes, opções de frete aéreo estão disponíveis. Cuidamos de toda a documentação de exportação incluindo Conhecimento de Embarque, Fatura Comercial e Certificado de Origem.

Nossa embalagem é projetada para a logística africana: proteção de espuma interna, caixas reforçadas externas e carregamento paletizado para utilização eficiente de contêineres.`,
    applicationsTitle: 'Aplicações por setor',
    constructionText: `Industrial: Máquinas CNC, braços de soldagem robótica, equipamentos de corte a laser e linhas de produção automatizadas. Unidades AVR trifásicas YOKE fornecem tensão estável para fabricação de precisão.`,
    miningText: `Mineração: Controles de motores de esteiras transportadoras, instalações de britadores, sistemas de ventilação e equipamentos de bombeamento subterrâneo. Operações de mineração na Zâmbia e África do Sul requerem tensão estável para proteger equipamentos caros de problemas de qualidade de energia.`,
    solarText: `Energia solar: Sistemas de inversores, equipamentos de carregamento de baterias e controladores de bombas solares. Unidades AVR YOKE protegem eletrônicos sensíveis de variações de tensão comuns em instalações solares off-grid.`,
  },
  ru: {
    title: 'Как выбрать подходящий АВР',
    selectionGuide: `Выбор правильного автоматического регулятора напряжения (АВР) для вашего оборудования имеет решающее значение для защиты и долговечности. На африканских рынках колебания напряжения от 160В до 280В — обычное явление, что делает регулирование напряжения необходимым для чувствительного оборудования.

Для однофазных применений (дома, офисы, магазины) рекомендуется стабилизатор серии SVC с мощностью, рассчитанной на полную нагрузку. Для трёхфазных промышленных применений (заводы, больницы, дата-центры) трёхфазные регуляторы серий TND или TSD обеспечивают сбалансированную коррекцию напряжения по всем фазам.

При выборе мощности АВР рассчитайте общую мощность всего подключаемого оборудования, затем умножьте на 1,2 для учёта пусковых токов. Для индуктивных нагрузок, таких как двигатели и компрессоры, используйте 2-3-кратную рабочую мощность для обработки пусковых токов.`,
    qualityTitle: 'Гарантия качества и сертификация',
    qualityText: `Каждый АВР YOKE проходит строгие испытания перед отгрузкой. Наши продукты сертифицированы CE и CB, соответствуют международным стандартам безопасности и производительности. Мы предоставляем полную техническую документацию, включая отчёты об испытаниях, руководства пользователя и копии сертификатов.

Наши производственные мощности сертифицированы по ISO 9001:2015. Для африканских рынков наша продукция соответствует соответстующим стандартам, включая требования SABS (ЮАР). Мы предоставляем 2-летнюю гарантию на все блоки АВР с выделенной послепродажной поддержкой.`,
    shippingTitle: 'Доставка в Африку',
    shippingText: `YOKE отправляет блоки АВР с наших производственных площадок в Китай в основные африканские порты, включая Дурбан (ЮАР), Бейра (Мозамбик) и Хараре (Зимбабве), по установленным морским маршрутам.

Стандартный срок доставки — 20-30 дней от подтверждения заказа до прибытия в порт. Для срочных заказов доступны варианты авиаперевозки. Мы оформляем всю экспортную документацию, включая коносамент, коммерческий инвойс и сертификат происхождения.

Наша упаковка разработана для африканской логистики: внутренняя пенная защита, усиленные картонные коробки снаружи и паллетирование для эффективного использования контейнеров.`,
    applicationsTitle: 'Применение по отраслям',
    constructionText: `Промышленность: Станки с ЧПУ, роботизированные сварочные манипуляторы, лазерное резальное оборудование и автоматизированные производственные линии. Трёхфазные блоки АВР YOKE обеспечивают стабильное напряжение для прецизионного производства.`,
    miningText: `Горнодобывающая промышленность: Управление двигателями конвейерных лент, установки дробилок, системы вентиляции и оборудование подземного водоотлива. Горные операции в Замбии и ЮАР требуют стабильного напряжения для защиты дорогостоящего оборудования от проблем с качеством электропитания.`,
    solarText: `Солнечная энергетика: Инверторные системы, оборудование зарядки аккумуляторов и контроллеры солнечных насосов. Блоки АВР YOKE защищают чувствительную электронику от колебаний напряжения, типичных для автономных солнечных установок.`,
  },
  ja: {
    title: '適切なAVRの選び方',
    selectionGuide: `機器に適した自動電圧調整器（AVR）の選択は、保護と長寿命に不可欠です。アフリカ市場では、160Vから280Vの範囲の電圧変動が一般的であり、敏感な機器には電圧調整が不可欠です。

単相用途（家庭、オフィス、店舗）には、SVCシリーズの安定器が推奨され、容量は全負荷に基づいて選択します。三相産業用途（工場、病院、データセンター）には、TNDシリーズまたはTSDシリーズの三相レギュレーターが全相にわたってバランスの取れた電圧補正を提供します。

AVR容量の選択時、接続する全機器の合計ワット数を計算し、突入電流を考慮して1.2倍してください。モーターやコンプレッサーなどの誘導負荷には、起動電流を処理するために定格ワット数の2〜3倍を使用してください。`,
    qualityTitle: '品質保証と認証',
    qualityText: `各YOKE AVRは出荷前に厳格なテストを受けています。製品はCEおよびCB認証を取得し、国際的な安全・性能基準を満たしています。テストレポート、ユーザーマニュアル、認証コピーを含む完全な技術文書を提供しています。

製造施設はISO 9001:2015認証取得済みです。アフリカ市場向け製品は、SABS（南アフリカ）要件を含む関連規格に準拠しています。全AVRユニットに2年間保証と専任のアフターサポートを提供しています。`,
    shippingTitle: 'アフリカへの出荷',
    shippingText: `YOKEは中国の製造施設から、確立された海上輸送ルートを通じて、ダーバン（南アフリカ）、ベイラ（モザンビーク）、ハラレ（ジンバブエ）などの主要アフリカ港口へAVRユニットを出荷しています。

標準リードタイムは注文確認から港口到着まで20〜30日です。緊急の場合、航空輸送オプションも利用可能です。船荷証券、商業インボイス、原産地証明書を含む全輸出書類を処理します。

パッケージはアフリカの物流に最適化：内部発泡保護、外部強化カートン、コンテナ効率利用のためのパレット積載。`,
    applicationsTitle: '業界別アプリケーション',
    constructionText: `産業用：CNCマシン、ロボット溶接アーム、レーザー切断装置、自動化生産ライン。YOKE三相AVRユニットは精密製造に安定した電圧を提供します。`,
    miningText: `鉱業：コンベアベルトモーター制御、クラッシャー設置、換気システム、地下ポンプ設備。ザンビアと南アフリカの鉱山作業では、高価な機器を電力品質問題から保護するため安定電圧が必要です。`,
    solarText: `太陽光エネルギー：インバーターシステム、バッテリー充電装置、ソーラーポンプコントローラー。YOKE AVRユニットはオフグリッド太陽光設置で一般的な電圧変動から敏感な電子機器を保護します。`,
  },
  de: {
    title: 'Wie man den richtigen AVR auswählt',
    selectionGuide: `Die Wahl des richtigen automatischen Spannungsreglers (AVR) für Ihre Ausrüstung ist entscheidend für Schutz und Langlebigkeit. Auf afrikanischen Märkten sind Spannungsschwankungen zwischen 160V und 280V üblich, was die Spannungsregelung für empfindliche Geräte unerlässlich macht.

Für einphasige Anwendungen (Haushalte, Büros, Geschäfte) wird der SVC-Serie-Stabilisator mit Leistung basierend auf der Gesamtlast empfohlen. Für dreiphasige Industrieanwendungen (Fabriken, Krankenhäuser, Rechenzentren) bieten dreiphasige Regler der TND- oder TSD-Serie ausgeglichenen Spannungsausgleich über alle Phasen.

Bei der Auswahl der AVR-Leistung berechnen Sie die Gesamtleistung aller anzuschließenden Geräte und multiplizieren mit 1,2 für Einschaltströme. Für induktive Lasten wie Motoren und Kompressoren verwenden Sie das 2-3-fache der Nennleistung für Anlaufströme.`,
    qualityTitle: 'Qualitätssicherung und Zertifizierungen',
    qualityText: `Jeder YOKE AVR durchläuft vor dem Versand strenge Tests. Unsere Produkte sind CE- und CB-zertifiziert und erfüllen internationale Sicherheits- und Leistungsstandards. Wir liefern vollständige technische Dokumentation einschließlich Testberichte, Benutzerhandbücher und Zertifikatskopien.

Unsere Fertigungsanlagen sind nach ISO 9001:2015 zertifiziert. Für afrikanische Märkte entsprechen unsere Produkte den einschlägigen Normen einschließlich SABS-Anforderungen (Südafrika). Wir bieten 2 Jahre Garantie auf alle AVR-Einheiten mit dediziertem Kundendienst.`,
    shippingTitle: 'Versand nach Afrika',
    shippingText: `YOKE versendet AVR-Einheiten von unseren Fertigungsstandorten in China zu wichtigen afrikanischen Häfen inklusive Durban (Südafrika), Beira (Mosambik) und Harare (Simbabwe) über etablierte Seefrachtwege.

Die Standardlieferzeit beträgt 20-30 Tage von der Auftragsbestätigung bis zur Hafenankunft. Für dringende Anforderungen stehen Luftfracht-Optionen zur Verfügung. Wir erledigen alle Exportdokumente inklusive Konossament, Handelsrechnung und Ursprungszeugnis.

Unsere Verpackung ist für afrikanische Logistik konzipiert: Innenschaumstoffschutz, außen verstärkte Kartons und palettierte Beladung für effiziente Containernutzung.`,
    applicationsTitle: 'Anwendungen nach Branche',
    constructionText: `Industrie: CNC-Maschinen, robotergesteuerte Schweißarme, Laserschneidausrüstung und automatisierte Produktionslinien. YOKE-Dreiphasen-AVR-Einheiten liefern stabile Spannung für Präzisionsfertigung.`,
    miningText: `Bergbau: Förderbandmotorsteuerungen, Brecheranlagen, Belüftungssysteme und untertägige Pumpenausrüstung. Bergbaubetriebe in Sambia und Südafrika erfordern stabile Spannung zum Schutz teurer Ausrüstung vor Stromqualitätsproblemen.`,
    solarText: `Solarenergie: Wechselrichtersysteme, Batterieladegeräte und Solarpumpensteuerungen. YOKE-AVR-Einheiten schützen empfindliche Elektronik vor Spannungsschwankungen, die in netzunabhängigen Solaranlagen üblich sind.`,
  },
  hi: {
    title: 'सही AVR का चयन कैसे करें',
    selectionGuide: `अपने उपकरण के लिए सही स्वचालित वोल्टेज नियामक (AVR) का चयन सुरक्षा और दीर्घायु के लिए महत्वपूर्ण है। अफ्रीकी बाज़ारों में, 160V से 280V तक की वोल्टेज उतार-चढ़ाव आम है, जो संवेदनशील उपकरणों के लिए वोल्टेज नियमन आवश्यक बनाती है।

एकल-चरण अनुप्रयोगों (घर, कार्यालय, दुकान) के लिए, कुल भार के आधार पर क्षमता वाले SVC श्रृंखला स्टेबलाइज़र की सिफ़ारिश की जाती है। त्रिक-चरण औद्योगिक अनुप्रयोगों (कारखाने, अस्पताल, डेटा सेंटर) के लिए, TND या TSD श्रृंखला के त्रिक-चरण नियामक सभी चरणों में संतुलित वोल्टेज सुधार प्रदान करते हैं।

AVR क्षमता चुनते समय, कनेक्ट किए जाने वाले सभी उपकरणों की कुल वाटेज की गणना करें, फिर सर्ज करंट के लिए 1.2 से गुणा करें। मोटर और कंप्रेसर जैसे प्रेरणिक भारों के लिए, प्रारंभिक करंट संभालने के लिए चल वाटेज का 2-3 गुना उपयोग करें।`,
    qualityTitle: 'गुणवत्ता आश्वासन और प्रमाणन',
    qualityText: `प्रत्येक YOKE AVR शिपमेंट से पहले कड़े परीक्षण से गुज़रता है। हमारे उत्पाद CE और CB प्रमाणित हैं, अंतरराष्ट्रीय सुरक्षा और प्रदर्शन मानकों को पूरा करते हैं। हम परीक्षण रिपोर्ट, उपयोगकर्ता मैनुअल और प्रमाणपत्र प्रतियां सहित पूर्ण तकनीकी दस्तावेज़ प्रदान करते हैं।

हमारी विनिर्माण सुविधाएँ ISO 9001:2015 प्रमाणित हैं। अफ्रीकी बाज़ारों के लिए, हमारे उत्पाद SABS (दक्षिण अफ्रीका) आवश्यकताओं सहित संबंधित मानकों को पूरा करते हैं। हम समर्पित बिक्री-पश्च समर्थन के साथ सभी AVR इकाइयों पर 2 साल की वारंटी प्रदान करते हैं।`,
    shippingTitle: 'अफ्रीका को शिपिंग',
    shippingText: `YOKE स्थापित समुद्री मार्गों के माध्यम से चीन में हमारी विनिर्माण सुविधाओं से डरबन (दक्षिण अफ्रीका), बेइरा (मोज़ांबिक), और हरारे (ज़िम्बाब्वे) सहित प्रमुख अफ्रीकी बंदरगाहों पर AVR इकाइयाँ भेजता है।

ऑर्डर पुष्टि से बंदरगाह पहुँच तक मानक लीड टाइम 20-30 दिन है। तत्काल आवश्यकताओं के लिए वायु माल विकल्प उपलब्ध हैं। हम बिल ऑफ लेडिंग, कमर्शियल इनवॉइस और सर्टिफिकेट ऑफ ओरिजिन सहित सभी निर्यात दस्तावेज़ीकरण संभालते हैं।

हमारा पैकेजिंग अफ्रीकी रसद के लिए डिज़ाइन किया गया है: आंतरिक फ़ोम सुरक्षा, बाहरी सुदृढ़ीकरण कार्टन, और कुशल कंटेनर उपयोग के लिए पैलेट लोडिंग।`,
    applicationsTitle: 'उद्योग के अनुसार अनुप्रयोग',
    constructionText: `औद्योगिक: CNC मशीनें, रोबोटिक वेल्डिंग आर्म, लेज़र कटिंग उपकरण, और स्वचालित उत्पादन लाइनें। YOKE त्रिक-चरण AVR इकाइयाँ सटीक विनिर्माण के लिए स्थिर वोल्टेज प्रदान करती हैं।`,
    miningText: `खनन: कन्वेयर बेल्ट मोटर नियंत्रण, क्रशर स्थापना, वेंटिलेशन सिस्टम, और भूमिगत पंपिंग उपकरण। ज़ाम्बिया और दक्षिण अफ्रीका में खनन संचालन को महंगे उपकरणों को बिजली गुणवत्ता समस्याओं से बचाने के लिए स्थिर वोल्टेज की आवश्यकता होती है।`,
    solarText: `सौर ऊर्जा: इन्वर्टर सिस्टम, बैटरी चार्जिंग उपकरण, और सोलर पंप कंट्रोलर। YOKE AVR इकाइयाँ ऑफ-ग्रिड सोलर इंस्टॉलेशन में आम वोल्टेज परिवर्तनों से संवेदनशील इलेक्ट्रॉनिक्स की रक्षा करती हैं।`,
  },
}
export default function ProductsContentSection({ locale }: ProductsContentSectionProps) {
  const texts = content[locale as keyof typeof content] || content.en
  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
      <section className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
        <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">{texts.title}</h2>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{texts.selectionGuide}</p>
      </section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
          <h2 className="text-xl md:text-2xl font-bold text-primary-900 mb-4">{texts.qualityTitle}</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">{texts.qualityText}</p>
        </section>
        <section className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100">
          <h2 className="text-xl md:text-2xl font-bold text-primary-900 mb-4">{texts.shippingTitle}</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">{texts.shippingText}</p>
        </section>
      </div>
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-6 md:p-8">
        <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-6">{texts.applicationsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-5 shadow-sm">
            <h3 className="font-bold text-primary-800 mb-2">🏭 {t(locale, 'productsContent.industrial')}</h3>
            <p className="text-gray-700 text-sm leading-relaxed">{texts.constructionText}</p>
          </div>
          <div className="bg-white rounded-lg p-5 shadow-sm">
            <h3 className="font-bold text-primary-800 mb-2">⛏️ {t(locale, 'productsContent.mining')}</h3>
            <p className="text-gray-700 text-sm leading-relaxed">{texts.miningText}</p>
          </div>
          <div className="bg-white rounded-lg p-5 shadow-sm">
            <h3 className="font-bold text-primary-800 mb-2">☀️ {t(locale, 'productsContent.solar')}</h3>
            <p className="text-gray-700 text-sm leading-relaxed">{texts.solarText}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
