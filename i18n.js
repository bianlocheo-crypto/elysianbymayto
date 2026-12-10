/* Elysian · Spanish / English switch for every page of the site.
   The pages are written in Spanish. This script translates them to English in place:
   every text node and alt / aria-label / title / placeholder attribute whose Spanish text is in D
   (or matches one of the RULES) is swapped, including text the page scripts write later
   (tour captions, plan labels, charts, gallery), which a MutationObserver catches.
   Language: ?lang=en|es in the URL, then the visitor's saved choice, then the browser language.
   Any <a data-lang-toggle> becomes the switch (shows the other language: "EN" or "ES").
   Load it in <head>, before the body, so the page is translated while it is parsed. */
(() => {
  const KEY = 'elysian-lang', ATTRS = ['alt', 'aria-label', 'title', 'placeholder'];
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  let lang = q === 'en' || q === 'es' ? q : saved === 'en' || saved === 'es' ? saved
    : ((navigator.languages && navigator.languages[0]) || navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
  if (q === 'en' || q === 'es') { try { localStorage.setItem(KEY, lang); } catch (e) {} }

  const D = {
    /* ---------- shared: nav, names, rooms ---------- */
    'Secciones': 'Sections',
    'Recorrido': 'Tour',
    'Proyecto': 'Project',
    'Galería': 'Gallery',
    'Finanzas': 'Finance',
    'Volver a Elysian': 'Back to Elysian',
    'Llegada': 'Arrival',
    'Acceso': 'Entrance',
    'Patio': 'Courtyard',
    'Cocina': 'Kitchen',
    'Recámara': 'Bedroom',
    'Vista al mar': 'Sea view',
    'Estancia': 'Living room',
    'Terraza': 'Terrace',
    'Terrazas': 'Terraces',
    'Recámara 2': 'Bedroom 2',
    'Recámara principal': 'Primary bedroom',
    'Baño 2': 'Bathroom 2',
    'Baño principal': 'Primary bathroom',
    'Vestidor': 'Walk-in closet',
    'Vestíbulo': 'Hall',
    'Lav.': 'Lndry.',
    'Blancos': 'Linen',
    'Bod.': 'Stor.',
    'Bodega': 'Storage',
    'Lavandería': 'Laundry',
    'Clóset de blancos': 'Linen closet',
    'Bodega / despensa': 'Storage / pantry',
    'Cocina · barra · comedor': 'Kitchen · bar · dining',
    'Cocina · barra · co…': 'Kitchen · bar · di…',
    'Cocina · comedor': 'Kitchen · dining',
    'Terraza recámara 2': 'Bedroom 2 terrace',
    'Terraza recámara principal': 'Primary bedroom terrace',
    'Terraza estancia': 'Living room terrace',
    'Terrazas cubiertas': 'Covered terraces',
    'Zona privada': 'Private zone',
    'Zona de día': 'Day zone',
    'Servicio': 'Service',
    'Mobiliario': 'Furniture',
    'Unidad vecina': 'Neighboring unit',
    'Patio de acceso': 'Entry courtyard',
    'Fachada al mar': 'Sea facade',
    'Vista aérea': 'Aerial view',
    'Planta alta': 'Upper floor',
    'Planta baja': 'Ground floor',
    'El privilegio de pertenecer.': 'The privilege of belonging.',
    'Elysian Private Estates · Mayto': 'Elysian Private Estates · Mayto',

    /* ---------- blueprint sheet (plan.js) ---------- */
    'UNIDAD VECINA': 'NEIGHBORING UNIT',
    '(EN ESPEJO)': '(MIRRORED)',
    'SUBE': 'UP',
    '▲ ACCESO': '▲ ENTRANCE',
    'BAÑO': 'BATH',
    'PRINCIPAL': '(PRIMARY)',
    'BARRA · COMEDOR': 'BAR · DINING',
    'PLANO': 'DRAWING',
    'PLANTA TIPO · PB Y PA': 'TYPICAL PLAN · GROUND & UPPER',
    'SUPERFICIE': 'AREA',
    '150.76 m² POR UNIDAD': '150.76 m² PER UNIT',
    'HUELLA BRUTA': 'GROSS FOOTPRINT',
    'PROGRAMA': 'PROGRAM',
    '2 REC. · 2 BAÑOS · 3 TERRAZAS': '2 BED · 2 BATH · 3 TERRACES',
    'NIVELES': 'LEVELS',
    '2 · 4 UNIDADES POR EDIFICIO': '2 · 4 UNITS PER BUILDING',
    'LÁMINA': 'SHEET',
    'REVISIÓN': 'REVISION',
    'REV. 3 · PRESENTACIÓN': 'REV. 3 · PRESENTATION',
    'FECHA': 'DATE',
    'SIMBOLOGÍA': 'LEGEND',
    'Muro': 'Wall',
    'Cancel de vidrio': 'Glass wall',
    'Barandal de vidrio': 'Glass railing',
    'Puerta abatible': 'Swing door',
    'Unidad vecina (referencia)': 'Neighboring unit (reference)',
    'ESCALA GRÁFICA (m)': 'GRAPHIC SCALE (m)',
    '1 m ≈ 38.5 px del original': '1 m ≈ 38.5 px of the original',
    'NOTAS': 'NOTES',
    'Cotas en metros, a paño de muro.': 'Dimensions in meters, to wall face.',
    'Escala deducida de la superficie': 'Scale derived from the declared',
    'declarada. Verificar con cotas': 'area. Check against the architect’s',
    'del arquitecto antes de obra.': 'dimensions before construction.',

    /* ---------- main page: loader, landing, tour ---------- */
    'Cargando Elysian': 'Loading Elysian',
    'Entrar': 'Enter',
    'Desliza · tres villas': 'Swipe · three villas',
    'Private Estates · Mayto, Jalisco. Rosea, Viridis y Caerulea: villas de dos niveles y cuatro residencias, sobre la sierra a 700 m del Pacífico.':
      'Private Estates · Mayto, Jalisco. Rosea, Viridis and Caerulea: two-level villas with four residences each, in the hills 700 m from the Pacific.',
    'Elige una villa': 'Choose a villa',
    'Repetir el vuelo desde el mar': 'Replay the flight from the sea',
    'Recorrido por la villa. Desliza, arrastra o usa las flechas para avanzar.': 'Villa tour. Swipe, drag or use the arrows to move.',
    'Entrar al proyecto': 'Enter the project',
    '← Las villas': '← The villas',
    'Ver el proyecto': 'See the project',
    'Espacio anterior': 'Previous space',
    'Espacio siguiente': 'Next space',
    'Espacios': 'Spaces',
    'Desliza o arrastra · la cámara te sigue': 'Swipe or drag · the camera follows you',
    'La llegada': 'The arrival',
    'Estacionamiento de grava y fachada de acceso.': 'Gravel parking court and entrance facade.',
    'El acceso': 'The entrance',
    'Entre las dos alas, el patio con su palma y las escaleras a las residencias altas.': 'Between the two wings, the courtyard with its palm and the stairs to the upper residences.',
    'El patio': 'The courtyard',
    'Escalera abierta a la planta alta, puertas de parota en arco y ventanas redondas con reja de latón.': 'Open stair to the upper floor, arched parota-wood doors and round windows with brass grilles.',
    '23.50 m². Isla de piedra que continúa en mesa para seis.': '23.50 m². A stone island that continues into a table for six.',
    '21.83 m², con terraza bajo un gran arco y vista al Pacífico.': '21.83 m², with a terrace under a great arch and a view of the Pacific.',
    'Arcos al mar': 'Arches to the sea',
    'Cuatro arcos anchos abajo y dos grandes arcos arriba, abiertos al Pacífico desde la ladera.': 'Four wide arches below and two great arches above, open to the Pacific from the hillside.',
    '15.08 m². En la pantalla, la planta tipo de Elysian.': '15.08 m². On the screen, the Elysian typical plan.',
    'Villa': 'Villa',
    'Las villas Rosea, Viridis y Caerulea de Elysian sobre una ladera de selva baja con vista al Pacífico.': 'Elysian’s Rosea, Viridis and Caerulea villas on a dry-forest hillside overlooking the Pacific.',

    /* ---------- main page: dossier ---------- */
    'Lámina A-01 · Planta tipo': 'Sheet A-01 · Typical plan',
    'Del recorrido al plano': 'From the tour to the plan',
    'Plano de la planta tipo de Elysian con cotas en metros': 'Elysian typical floor plan with dimensions in meters',
    '01 · Análisis': '01 · Analysis',
    'Una ladera a 700 m del Pacífico': 'A hillside 700 m from the Pacific',
    'Cada villa es un edificio de dos niveles con cuatro residencias privadas de 150.76 m², dos por nivel en espejo alrededor de un patio con palma; una escalera abierta en el patio lleva a cada residencia alta. Están en la sierra de Mayto y miran por encima de la planicie costera hacia el mar. 20°15′38″ N · 105°34′36″ O.':
      'Each villa is a two-level building with four private residences of 150.76 m², two per level, mirrored around a courtyard with a palm; an open stair in the courtyard leads to each upper residence. They sit in the hills of Mayto and look out over the coastal plain to the sea. 20°15′38″ N · 105°34′36″ W.',
    'al Pacífico': 'to the Pacific',
    'Villas': 'Villas',
    'Residencias': 'Residences',
    'm² por residencia': 'm² per residence',
    'Niveles': 'Levels',
    'Recámaras': 'Bedrooms',
    'Corte esquemático del sitio: mar, playa, planicie costera y ladera con las tres villas a 700 metros de la costa': 'Schematic site section: sea, beach, coastal plain and hillside with the three villas 700 meters from the coast',
    'VISTA AL PACÍFICO': 'VIEW OF THE PACIFIC',
    'BRISA': 'BREEZE',
    'PACÍFICO': 'PACIFIC',
    'PLAYA': 'BEACH',
    'PLANICIE COSTERA': 'COASTAL PLAIN',
    'LADERA · SELVA BAJA': 'HILLSIDE · DRY FOREST',
    'Esquema sin escala vertical': 'Diagram, no vertical scale',
    'Vista real desde el terreno': 'Actual view from the site',
    'Vista real desde el terreno: selva baja en primer plano y el mar en el horizonte.': 'Actual view from the site: dry forest in the foreground and the sea on the horizon.',
    '02 · Idea rectora': '02 · Guiding idea',
    'Los Campos Elíseos, hechos de barro y luz': 'The Elysian Fields, made of clay and light',
    'En la mitología griega, los Campos Elíseos eran un lugar reservado a unos pocos. Elysian lo traduce en volúmenes monolíticos de estuco, arcos que enmarcan el mar y patios que guardan la intimidad.':
      'In Greek mythology, the Elysian Fields were a place reserved for a few. Elysian translates that into monolithic plaster volumes, arches that frame the sea and courtyards that keep things private.',
    'El arco': 'The arch',
    'Enmarca el mar desde cada recámara y la estancia.': 'Frames the sea from every bedroom and the living room.',
    'Recibe con la palma y protege la intimidad.': 'Welcomes you with the palm and protects your privacy.',
    'El muro': 'The wall',
    'Estuco a mano que guarda la sombra y el fresco.': 'Hand-applied plaster that holds shade and coolness.',
    'Axonometría en línea del edificio de dos niveles: cuatro residencias en espejo alrededor del patio, con la galería de arcos.': 'Line axonometric of the two-level building: four mirrored residences around the courtyard, with the arcade.',
    '03 · Función espacial': '03 · Spatial function',
    'Día y descanso, abiertos al mar': 'Day and rest, open to the sea',
    'La estancia y la recámara principal comparten la galería de arcos frente al Pacífico. Baños, vestidor y servicios quedan al centro, entre las dos alas.':
      'The living room and the primary bedroom share the arcade facing the Pacific. Bathrooms, walk-in closet and services sit in the middle, between the two wings.',
    'Planta coloreada por zonas': 'Plan colored by zone',
    'Superficie por zona en metros cuadrados': 'Area by zone in square meters',
    'Superficie de cada espacio en metros cuadrados': 'Area of each space in square meters',
    'Ver tabla de áreas': 'See area table',
    'Espacio': 'Space',
    'Medidas (m)': 'Dimensions (m)',
    'Interiores netos': 'Net interiors',
    'Terrazas netas': 'Net terraces',
    'Huella bruta (muros + terrazas)': 'Gross footprint (walls + terraces)',
    'Declarado en lámina': 'Declared on sheet',
    'Alzado al mar': 'Sea elevation',
    'Alzado de acceso': 'Entrance elevation',
    'Alzado hacia el mar: cuatro arcos anchos en planta baja y dos grandes arcos en planta alta.': 'Sea elevation: four wide arches on the ground floor and two great arches on the upper floor.',
    'Alzado de acceso: dos niveles, escaleras abiertas en el patio, puertas en arco y ventanas redondas.': 'Entrance elevation: two levels, open stairs in the courtyard, arched doors and round windows.',
    '04 · Interior': '04 · Interior',
    'Una planta, tres atmósferas': 'One plan, three atmospheres',
    'Las doce residencias comparten planta, mobiliario y maderas; cada villa tiene su color. Cambia el color del estuco: rosa barro, verde salvia y azul concreto, todos aplanados a mano.':
      'All twelve residences share the plan, furniture and woods; each villa has its own color. Only the plaster changes: clay pink, sage green and concrete blue, all hand-troweled.',
    'Estuco rosa · travertino · fresno · zellige rosa': 'Pink plaster · travertine · ash · pink zellige',
    'Estuco salvia · travertino · fresno · zellige salvia': 'Sage plaster · travertine · ash · sage zellige',
    'Concreto azul · travertino · fresno · zellige azul': 'Blue concrete · travertine · ash · blue zellige',
    'Recámara principal de Rosea con vista al mar a través de un gran arco.': 'Rosea’s primary bedroom with a sea view through a great arch.',
    'Cocina de Viridis con muros verde salvia y mesa para seis.': 'Viridis kitchen with sage-green walls and a table for six.',
    'Estancia de Caerulea con muros de concreto azul y vista al mar.': 'Caerulea living room with blue concrete walls and a sea view.',
    '05 · Respuesta ambiental': '05 · Climate response',
    'Sombra profunda, brisa que sube la ladera': 'Deep shade, a breeze rising up the hill',
    'En ambos niveles, la galería de arcos crea terrazas cubiertas de 1.5 m que dan sombra a los ventanales. La brisa del mar sube la ladera, entra por los arcos y cruza la casa hacia el patio. Los muros masivos y la celosía filtran la luz.':
      'On both levels, the arcade creates 1.5 m covered terraces that shade the windows. The sea breeze climbs the hillside, enters through the arches and crosses the house to the courtyard. Thick walls and brick lattice filter the light.',
    'Estrategias de diseño. El desempeño térmico se confirmará en el proyecto ejecutivo.': 'Design strategies. Thermal performance will be confirmed in the construction documents.',
    'Corte de dos niveles: el sol alto queda en las terrazas; la brisa entra por los arcos de cada nivel y cruza hacia el patio': 'Two-level section: the high sun stays on the terraces; the breeze enters through the arches on each level and crosses to the courtyard',
    'TERRAZA 1.5 m': 'TERRACE 1.5 m',
    'ARCOS': 'ARCHES',
    'SOL ALTO: SOMBRA EN LAS TERRAZAS': 'HIGH SUN: SHADE ON THE TERRACES',
    'BRISA DEL MAR': 'SEA BREEZE',
    'HACIA EL PATIO': 'TO THE COURTYARD',
    'Implantación en la ladera': 'Placement on the hillside',
    'Vista aérea de una villa de dos niveles en la ladera de selva baja con el mar al fondo.': 'Aerial view of a two-level villa on the dry-forest hillside with the sea beyond.',
    'Volver a las villas': 'Back to the villas',
    'Explorar el modelo 3D': 'Explore the 3D model',
    'Imágenes y video generados a partir del modelo 3D de la planta tipo; son ilustrativos. Medidas aproximadas, deducidas de la superficie declarada y sujetas al proyecto ejecutivo.':
      'Images and video generated from the 3D model of the typical plan; they are illustrative. Dimensions are approximate, derived from the declared area and subject to the construction documents.',
    'Desliza ↓ para avanzar →': 'Swipe ↓ to continue →',

    /* ---------- gallery ---------- */
    'Galería · Elysian': 'Gallery · Elysian',
    'Dos niveles, cuatro residencias por villa, tres colores. Toca una imagen para verla completa y cambia de color sin salir de la habitación.':
      'Two levels, four residences per villa, three colors. Tap an image to see it full size and switch colors without leaving the room.',
    'Filtrar por villa': 'Filter by villa',
    'Todas': 'All',
    'Estuco rosa barro · travertino · fresno · zellige rosa': 'Clay-pink plaster · travertine · ash · pink zellige',
    'Estuco verde salvia · travertino · fresno · zellige salvia': 'Sage-green plaster · travertine · ash · sage zellige',
    'Galería de arcos sobre la ladera': 'Arcade on the hillside',
    'Estacionamiento de grava y fachada de acceso': 'Gravel parking court and entrance facade',
    'Puerta de parota y ventanas redondas': 'Parota-wood door and round windows',
    'Isla de piedra y mesa de roble': 'Stone island and oak table',
    'Dos arcos hacia el Pacífico': 'Two arches facing the Pacific',
    'Vista al mar entre dos arcos': 'Sea view between two arches',
    'La planta en pantalla': 'The plan on screen',
    'Lámina A-01 en la estancia': 'Sheet A-01 in the living room',
    'Formato vertical': 'Vertical format',
    'Imágenes generadas a partir del modelo 3D de la planta tipo; son ilustrativas. ·': 'Images generated from the 3D model of the typical plan; they are illustrative. ·',
    'Las tres villas, Rosea, Viridis y Caerulea, sobre la ladera de selva baja con vista al Pacífico.': 'The three villas, Rosea, Viridis and Caerulea, on the dry-forest hillside overlooking the Pacific.',
    'Imagen ampliada': 'Enlarged image',
    'Cerrar': 'Close',
    'Anterior': 'Previous',
    'Siguiente': 'Next',
    'Ver esta habitación en otro color': 'See this room in another color',

    /* ---------- 3D model page ---------- */
    'Modelo 3D · Elysian': '3D Model · Elysian',
    'Plano': 'Drawing',
    'Planta tipo (unidad)': 'Typical plan (unit)',
    'Superficie': 'Area',
    '150.76 m² interiores': '150.76 m² interior',
    'Programa': 'Program',
    '2 rec. · 2 baños · 3 terrazas': '2 bed · 2 bath · 3 terraces',
    '2 · 4 unidades por edificio': '2 · 4 units per building',
    'Lámina A-01': 'Sheet A-01',
    'Plano arquitectónico': 'Architectural plan',
    'La planta tipo que comparten las cuatro residencias de cada villa, en planta baja y planta alta, con cotas en metros. Medidas aproximadas, sujetas al proyecto ejecutivo.':
      'The typical plan shared by the four residences of each villa, on the ground and upper floors, with dimensions in meters. Dimensions are approximate and subject to the construction documents.',
    'Plano tipo blueprint de la unidad Elysian': 'Blueprint-style plan of the Elysian unit',
    'Modelo M-01': 'Model M-01',
    'Modelo 3D': '3D model',
    'Vista': 'View',
    'Aérea': 'Aerial',
    'Planta': 'Plan',
    'Dron': 'Drone',
    'Cortar muros a 1.20 m': 'Cut walls at 1.20 m',
    'Nombres de espacios': 'Room names',
    'Techo': 'Roof',
    'Arrastra para girar · rueda o pellizco para acercar · clic derecho o dos dedos para mover': 'Drag to rotate · scroll or pinch to zoom · right-click or two fingers to pan',
    'Cuadro de áreas': 'Area schedule',
    'Espacios y medidas': 'Spaces and dimensions',
    'Área (m²)': 'Area (m²)',
    'Medidas interiores a paño de muro. La huella bruta incluye muros y terrazas cubiertas, y es la cifra que coincide con los 150.76 m² declarados.':
      'Interior dimensions to wall face. The gross footprint includes walls and covered terraces, and is the figure that matches the declared 150.76 m².',
    'No se pudo cargar el motor 3D. Revisa tu conexión y recarga la página.': 'The 3D engine could not load. Check your connection and reload the page.',
    'Este navegador no pudo iniciar WebGL, que el modelo 3D necesita. Ábrelo en Chrome, Safari o Edge actualizados.': 'This browser could not start WebGL, which the 3D model needs. Open it in an up-to-date Chrome, Safari or Edge.',

    /* ---------- finance page ---------- */
    'Finanzas · Elysian': 'Finance · Elysian',
    'Plan financiero · Propuesta preliminar · Diciembre 2026': 'Financial plan · Preliminary proposal · December 2026',
    'Vista aérea de la villa Rosea, de dos niveles, sobre la ladera de selva baja con el Pacífico al fondo.': 'Aerial view of the two-level Rosea villa on the dry-forest hillside with the Pacific beyond.',
    'Ya está liquidado el 85% del terreno, valuado en alrededor de $13 millones. Buscamos un inversionista fundador para cubrir notaría, permisos y la obra de la casa demo con socios estratégicos. Con la demo abierta, Elysian crece por bloques, financiado con lo que los compradores ya pagaron.':
      '85% of the land, valued at around $13 million, is already paid. We are looking for a founding investor to cover the notary, permits and construction of the demo house with strategic partners. Once the demo is open, Elysian grows in blocks, funded by what buyers have already paid.',
    'Capital fundador': 'Founder capital',
    'Interés simple anual': 'Simple annual interest',
    'MESES': 'MONTHS',
    'Plazo desde el primer desembolso': 'Term from the first disbursement',
    'Pago al vencimiento': 'Payment at maturity',
    'Capítulos': 'Chapters',
    'Cómo funciona': 'How it works',
    'Uso de fondos': 'Use of funds',
    'Rendimiento': 'Returns',
    'Garantía': 'Guarantee',
    'Ventas por bloques': 'Sales in blocks',
    'Prelación': 'Priority',
    'Escenarios': 'Scenarios',
    'Condiciones': 'Conditions',
    '01 · Cómo funciona': '01 · How it works',
    'Un capital, una demo, y el proyecto crece solo.': 'One investment, one demo, and the project grows on its own.',
    'El terreno ya está casi pagado. El capital fundador cubre dos cosas: notaría y trámites de construcción, y la obra de la casa demo. A partir de ahí, cada bloque de villas se financia con los anticipos y pagos de avance que los compradores ya pagaron, no con deuda nueva.':
      'The land is almost paid off. The founder capital covers two things: the notary and construction permits, and building the demo house. From there, each block of villas is funded by the deposits and progress payments buyers have already made, not by new debt.',
    'Terreno 85% liquidado': 'Land 85% paid',
    'Ya se pagó el 85% del valor del terreno, de alrededor de $13,000,000 MXN. El saldo se liquida según lo pactado con el dueño.': '85% of the land’s value, around $13,000,000 MXN, has already been paid. The balance is paid as agreed with the owner.',
    '85% pagado · ~$13 M': '85% paid · ~$13 M',
    'Entra el fundador': 'The founder comes in',
    '$3,000,000 MXN: $1,000,000 para notaría, licencias y master plan, y $2,000,000 para construir la casa demo. El dinero se libera conforme se cumplen los hitos.':
      '$3,000,000 MXN: $1,000,000 for the notary, licenses and master plan, and $2,000,000 to build the demo house. Funds are released as milestones are met.',
    '$3.0 M · 15% simple': '$3.0 M · 15% simple',
    'Abre la casa demo': 'The demo house opens',
    'Se construye con socios estratégicos que mejoran condiciones de compra y controlan el costo por villa. Su apertura activa el primer bloque comercial.':
      'It is built with strategic partners who improve purchasing terms and control the cost per villa. Its opening starts the first sales block.',
    'Activa el bloque 1': 'Starts block 1',
    'Preventas por bloques': 'Presales in blocks',
    'Friends & Family y preventa pública pagan anticipos y avances de obra. Lo que se cobra financia las siguientes unidades.': 'Friends & Family and public presale buyers pay deposits and construction progress payments. What is collected funds the next units.',
    'Autofinanciado': 'Self-funded',
    'Repago al fundador': 'Founder repayment',
    'Lo que entra con las escrituras de las villas se reserva para pagar capital e interés, a más tardar en el mes 24.': 'Income from villa closings is set aside to repay capital and interest, by month 24 at the latest.',
    '$3.9 M al mes 24': '$3.9 M at month 24',
    '02 · Uso de fondos': '02 · Use of funds',
    'Cada peso tiene un destino.': 'Every peso has a purpose.',
    'El capital tiene dos destinos con montos definidos: un tercio para dejar el proyecto listo para construir, en notaría y trámites, y dos tercios para la obra de la casa demo.':
      'The capital goes to two set amounts: one third to get the project ready to build, through the notary and permits, and two thirds to build the demo house.',
    'Capital total solicitado': 'Total capital requested',
    'Notaría y trámites · $1.0 M': 'Notary and permits · $1.0 M',
    'Obra de la casa demo · $2.0 M': 'Demo house construction · $2.0 M',
    'Notaría y trámites · $1,000,000': 'Notary and permits · $1,000,000',
    'Trabajo notarial y terminación de toda la tramitología de construcción: licencias de construcción, master plan y demás permisos.': 'Notary work and completing all construction paperwork: building licenses, master plan and other permits.',
    'Obra de la casa demo · $2,000,000': 'Demo house construction · $2,000,000',
    'Construcción de la casa demo con los socios estratégicos, con alcance, calendario y pagos por avance.': 'Building the demo house with the strategic partners, with a set scope, schedule and progress payments.',
    'Desembolsos contra hitos': 'Disbursements against milestones',
    'Trámites': 'Permits',
    'Los recursos de notaría y permisos se liberan contra cada trámite y su comprobante.': 'Notary and permit funds are released against each filing and its receipt.',
    'Obra': 'Construction',
    'Los pagos de obra se programan contra presupuesto y estimaciones verificadas.': 'Construction payments are scheduled against the budget and verified progress estimates.',
    'Alcance asegurado': 'Scope secured',
    'Se confirma que el alcance de la demo y las aportaciones de los socios alcanzan para terminarla con los recursos comprometidos.': 'We confirm that the demo’s scope and the partners’ contributions are enough to finish it with the committed funds.',
    '03 · Rendimiento del fundador': '03 · Founder returns',
    'Mueve el tiempo y mira crecer tu capital.': 'Move through time and watch your capital grow.',
    'Mismo plan de pago: a 12 meses el inversionista recibe su capital más el 15%; a 24 meses, su capital más el 30%. Es interés simple del 15% anual, sin capitalización. Durante los primeros 12 meses no se puede liquidar antes de tiempo. Después, el proyecto puede pagar en cualquier momento el capital más el interés acumulado a esa fecha.':
      'The same payment plan: at 12 months the investor receives their capital plus 15%; at 24 months, their capital plus 30%. It is 15% simple annual interest, not compounded. The loan cannot be repaid early during the first 12 months. After that, the project can pay back the capital plus the interest accrued to date at any time.',
    'Mes de liquidación': 'Payoff month',
    'Vencimiento': 'Maturity',
    'Liquidación anticipada': 'Early payoff',
    'Sin liquidación anticipada': 'No early payoff',
    'Escenarios rápidos': 'Quick scenarios',
    'Capital': 'Capital',
    'Interés acumulado': 'Accrued interest',
    'Rendimiento sobre capital': 'Return on capital',
    'Recibes': 'You receive',
    'Supuesto: los $3,000,000 se desembolsan completos al inicio y no hay pagos antes de la liquidación. Si los desembolsos se hacen en partes, cada uno genera interés desde su fecha.':
      'Assumption: the full $3,000,000 is disbursed at the start and nothing is paid before payoff. If it is disbursed in parts, each part earns interest from its own date.',
    'Mes de liquidación': 'Payoff month',
    'PERMANENCIA MÍNIMA': 'MINIMUM TERM',
    'LIQUIDACIÓN ANTICIPADA POSIBLE': 'EARLY PAYOFF ALLOWED',
    'Gráfica del saldo a favor del fundador, de $3,000,000 a $3,900,000 en 24 meses.': 'Chart of the balance owed to the founder, from $3,000,000 to $3,900,000 over 24 months.',
    '04 · Garantía': '04 · Guarantee',
    '3 escenarios': '3 scenarios',
    '04 · Tres escenarios': '04 · Three scenarios',
    'En los tres escenarios, el inversionista gana.': 'In all three scenarios, the investor wins.',
    'El contrato prevé tres resultados. En los dos primeros, el inversionista recibe su capital con rendimiento. En el tercero, si no se le liquida en el plazo pactado, se queda con la casa demo terminada en lugar del pago, conforme a la garantía que se formalice e inscriba. Mientras la garantía esté vigente, la casa demo no se vende.':
      'The contract provides for three outcomes. In the first two, the investor gets their capital back with a return. In the third, if they are not paid within the agreed term, they keep the finished demo house instead of the payment, under the guarantee to be formalized and registered. While the guarantee is in force, the demo house is not sold.',
    'Escenario 1 · Al mes 12: capital + 15%': 'Scenario 1 · At month 12: capital + 15%',
    'Escenario 2 · Al mes 24: capital + 30%': 'Scenario 2 · At month 24: capital + 30%',
    'Escenario 3 · Sin liquidación: la casa demo terminada': 'Scenario 3 · Not repaid: the finished demo house',
    'En el escenario 3, el inversionista recibe solo la propiedad, en lugar del pago: una casa terminada con valor comercial estimado de': 'In scenario 3, the investor receives only the property, instead of the payment: a finished house with an estimated market value of',
    ', y el terreno le sale gratis. Este escenario supone la casa demo terminada y la garantía formalizada e inscrita. La cobertura real dependerá del avalúo.':
      ', and the land comes free. This scenario assumes the demo house is finished and the guarantee is formalized and registered. Actual coverage will depend on the appraisal.',
    'Con el 85% del terreno ya pagado, Elysian busca $3,000,000 MXN: $1 M para notaría y permisos, y $2 M para construir la casa demo. En los tres escenarios, el inversionista gana: recibe 15% a 12 meses o 30% a 24 meses, y si no se le liquida en ese plazo, se queda con la casa demo terminada, con valor estimado de $4.0 a $4.5 M, en lugar del pago.':
      'With 85% of the land already paid, Elysian is raising $3,000,000 MXN: $1 M for the notary and permits, and $2 M to build the demo house. In all three scenarios, the investor wins: they receive 15% at 12 months or 30% at 24 months, and if not paid within that term, they keep the finished demo house, with an estimated value of $4.0 to $4.5 M, instead of the payment.',
    'Si no se le paga, se queda con la casa.': 'If they aren’t paid, they keep the house.',
    'Si el capital y el rendimiento no se liquidan en el plazo pactado, el inversionista se queda con la casa demo terminada, conforme a la garantía que se formalice e inscriba. Mientras la garantía esté vigente, la casa demo no se vende.':
      'If the capital and return are not paid within the agreed term, the investor keeps the finished demo house, under the guarantee to be formalized and registered. While the guarantee is in force, the demo house is not sold.',
    'Casa demo terminada · valor estimado': 'Finished demo house · estimated value',
    '100% al inversionista': '100% to the investor',
    'Valor comercial estimado de la casa demo terminada': 'Estimated market value of the finished demo house',
    'Pago al fundador al mes 24': 'Payment to the founder at month 24',
    'Capital invertido': 'Capital invested',
    'En el peor caso, el inversionista recibe una propiedad terminada con valor comercial estimado de': 'In the worst case, the investor receives a finished property with an estimated market value of',
    '$4.0 a $4.5 M': '$4.0 to $4.5 M',
    'a cambio de': 'in exchange for',
    ': recupera su capital y gana en valor de propiedad, y el terreno le sale gratis. La garantía es un': ': they recover their capital and gain in property value, and the land comes free. The guarantee is a',
    'respaldo': 'backstop',
    ', no la fuente principal de repago: el capital y el rendimiento se pagan con las escrituras de las villas vendidas. La cobertura real dependerá del avalúo y de los términos de la garantía.':
      ', not the main source of repayment: capital and return are paid from the closings of the villas sold. Actual coverage will depend on the appraisal and the terms of the guarantee.',
    '05 · Ventas por bloques': '05 · Sales in blocks',
    'Los compradores financian la obra.': 'Buyers fund the construction.',
    'Cada comprador paga en tres momentos: a la firma, durante la obra y a la escritura. Los primeros compradores (Friends & Family) adelantan más a cambio de entrar primero.':
      'Each buyer pays at three moments: at signing, during construction and at closing. The first buyers (Friends & Family) pay more up front in exchange for getting in first.',
    'Plan de pagos': 'Payment plan',
    'Friends & Family': 'Friends & Family',
    'Preventa pública': 'Public presale',
    'Cobros por unidad': 'Payments per unit',
    'A la firma': 'At signing',
    'Avances de obra': 'Construction progress',
    'A escritura': 'At closing',
    'Referencias regionales con cobros escalonados': 'Regional references with staged payments',
    'enganche · 12 pagos · entrega': 'down payment · 12 payments · delivery',
    'enganche · 8 mensualidades · entrega': 'down payment · 8 monthly payments · delivery',
    'Los precios y el ritmo de ventas de Elysian se fijarán con comparables específicos de Mayto y evidencia de cierres.': 'Elysian’s prices and sales pace will be set with Mayto-specific comparables and evidence of closed sales.',
    'Inventario terminado': 'Finished inventory',
    'El comprador paga el saldo a la escritura, conforme al contrato comercial.': 'The buyer pays the balance at closing, under the sales contract.',
    'Casa demo': 'Demo house',
    'Reservada como respaldo del fundador mientras la garantía esté vigente.': 'Held as the founder’s backstop while the guarantee is in force.',
    'Crecimiento por bloques': 'Growth in blocks',
    'Ningún bloque arranca sin caja que lo respalde.': 'No block starts without cash to back it.',
    'Bloque': 'Block',
    'Siguientes': 'Next',
    'Esquema ilustrativo. El inventario, precio y calendario de cada bloque se definen con el presupuesto y la demanda.': 'Illustrative diagram. Each block’s inventory, price and schedule are set by budget and demand.',
    'Regla para iniciar un bloque': 'Rule for starting a block',
    'Toca cada condición. El bloque solo se libera cuando se cumplen las tres.': 'Tap each condition. The block is released only when all three are met.',
    'La caja libre alcanza': 'Free cash is enough',
    'Cubre los costos ya comprometidos, lo que hay que pagar hasta el siguiente hito cobrable y la reserva mínima.': 'It covers costs already committed, what must be paid until the next billable milestone, and the minimum reserve.',
    'Terminar está cubierto': 'Finishing is covered',
    'El costo completo de terminar las villas ya vendidas está cubierto con caja, cobros contractuales prudentes y cualquier tramo fundador disponible.': 'The full cost of finishing the villas already sold is covered by cash, prudent contractual collections and any available founder tranche.',
    'Proyección mensual limpia': 'Clean monthly forecast',
    'La proyección separa el dinero restringido, las posibles devoluciones y los anticipos que aún no se cobran.': 'The forecast separates restricted money, possible refunds and deposits not yet collected.',
    'Posponer o reducir el bloque': 'Postpone or reduce the block',
    'Liberar bloque': 'Release block',
    'Cobertura suficiente: se puede liberar': 'Coverage is enough: it can be released',
    'Todos los bloques liberados': 'All blocks released',
    '06 · Prelación del efectivo': '06 · Cash priority',
    'El orden en que se paga cada peso.': 'The order in which every peso is paid.',
    'El dinero de cada escritura cae en cascada: primero se asegura que las villas vendidas se terminen y entreguen, luego se reserva lo del fundador, y solo después se liquida el terreno y se reparte el remanente. Siempre respetando la prelación contractual y legal.':
      'The money from each closing flows down in a cascade: first it makes sure the villas sold are finished and delivered, then it sets aside the founder’s share, and only after that is the land paid off and the remainder shared. Always within the contractual and legal order of priority.',
    'Cobro por escrituración': 'Collection at closing',
    'Saldo que paga cada comprador al escriturar su villa': 'The balance each buyer pays when closing on their villa',
    'Obligaciones y reservas de obra': 'Construction obligations and reserves',
    'Obligaciones exigibles y reservas para terminar y entregar las villas comprometidas.': 'Obligations due and reserves to finish and deliver the villas committed.',
    'Fundador': 'Founder',
    'Capital e interés del fundador': 'Founder capital and interest',
    'Reserva de repago hasta cubrir $3,900,000 a más tardar en el mes 24. La venta de la demo no cuenta mientras respalde la garantía.': 'Repayment reserve until $3,900,000 is covered, by month 24 at the latest. Selling the demo does not count while it backs the guarantee.',
    'Terreno': 'Land',
    'Saldo del terreno': 'Land balance',
    'El 15% restante del terreno, según lo pactado con el dueño: pago diferido o entrega en especie.': 'The remaining 15% of the land, as agreed with the owner: deferred payment or payment in kind.',
    'Socios': 'Partners',
    'Remanente': 'Remainder',
    'Se distribuye conforme a los acuerdos del proyecto.': 'Distributed under the project agreements.',
    '↻ Ver la cascada otra vez': '↻ Watch the cascade again',
    '07 · Escenarios': '07 · Scenarios',
    'Preparado para el escenario difícil.': 'Ready for the hard scenario.',
    'Cada mes se revisan presupuesto y caja en tres escenarios. Si la caja no alcanza para terminar las villas comprometidas y mantener la reserva de repago, se ajusta el tamaño o el calendario del siguiente bloque. La reserva del fundador no se toca.':
      'Every month, budget and cash are reviewed under three scenarios. If cash is not enough to finish the committed villas and keep the repayment reserve, the size or timing of the next block is adjusted. The founder’s reserve is never touched.',
    'Escenario': 'Scenario',
    'Cobros según calendario': 'Payments on schedule',
    'Retraso de anticipos': 'Late deposits',
    'Retraso con sobrecostos': 'Delays with cost overruns',
    'Bloques de obra': 'Construction blocks',
    'Reserva de repago · completa al mes 24': 'Repayment reserve · full by month 24',
    'Esquema ilustrativo de ritmo, sin cifras.': 'Illustrative pacing diagram, no figures.',
    'Respuesta': 'Response',
    'Los anticipos y avances llegan como dice cada contrato. Los bloques se liberan al ritmo previsto y la reserva de repago se llena con las escrituras.': 'Deposits and progress payments arrive as each contract says. Blocks are released at the planned pace and the repayment reserve fills with closings.',
    'Se sigue el plan. Se mantiene la reserva mínima de caja y se libera cada bloque cuando pasa la regla.': 'The plan holds. The minimum cash reserve is kept and each block is released when it passes the rule.',
    'Los compradores pagan más tarde de lo previsto. Hay menos caja libre en cada revisión mensual.': 'Buyers pay later than planned. There is less free cash at each monthly review.',
    'El siguiente bloque se pospone hasta que la caja vuelva a cubrir lo comprometido. Las villas ya vendidas se terminan, y la reserva del fundador se mantiene intacta.': 'The next block is postponed until cash covers what is committed again. The villas already sold are finished, and the founder’s reserve stays intact.',
    'El escenario de estrés: los cobros se atrasan y además la obra cuesta más. Sube el costo de terminar las villas comprometidas.': 'The stress scenario: payments come late and construction also costs more. The cost of finishing the committed villas goes up.',
    'Primero se terminan y entregan las villas vendidas y se protege la reserva de repago. El siguiente bloque se reduce y se espacia. El plan está pensado para superar este escenario sin crédito adicional.': 'First, the villas sold are finished and delivered and the repayment reserve is protected. The next block is made smaller and spaced out. The plan is designed to get through this scenario without additional credit.',
    '08 · Condiciones': '08 · Conditions',
    'Lo que se cumple antes de cada paso.': 'What must be met before each step.',
    'La primera fase solo arranca con el terreno, los contratos y los socios documentados. El crecimiento solo sigue con datos reales de la demo.': 'The first phase starts only once the land, the contracts and the partners are documented. Growth continues only with real data from the demo.',
    'Antes de cerrar el capital fundador': 'Before closing the founder capital',
    'Documentar el pago del 85% del terreno y formalizar con el dueño cómo se liquida el saldo.': 'Document the payment of 85% of the land and formalize with the owner how the balance is paid.',
    'Verificar título, uso de suelo, acceso, servicios y permisos.': 'Verify title, land use, access, utilities and permits.',
    'Documentar con los socios estratégicos alcance, precios, descuentos de compra, plazos y garantías, y comparar sus cotizaciones con alternativas equivalentes.': 'Document scope, prices, purchasing discounts, timelines and warranties with the strategic partners, and compare their quotes with equivalent alternatives.',
    'Validar con asesoría jurídica el contrato del préstamo, la garantía y el régimen del terreno.': 'Have legal counsel validate the loan contract, the guarantee and the land’s legal regime.',
    'Antes de cobrar preventas, cumplir NOM-247-SE-2021 y registrar el contrato de adhesión ante PROFECO.': 'Before collecting presales, comply with NOM-247-SE-2021 and register the standard-form contract with PROFECO.',
    'Con compradores extranjeros, confirmar con la notaría el régimen de zona restringida, el fideicomiso y el permiso de SRE.': 'With foreign buyers, confirm the restricted-zone regime, the bank trust (fideicomiso) and the SRE permit with the notary.',
    'Antes de escalar': 'Before scaling',
    'Con la demo terminada, medir el costo real por villa, el tiempo de obra y cuántas visitas se convierten en enganches.': 'With the demo finished, measure the real cost per villa, the construction time and how many visits turn into down payments.',
    'Liberar cada bloque según cobranza y costo por terminar.': 'Release each block according to collections and cost to finish.',
    'Fijar con el fundador una reserva de caja mensual.': 'Set a monthly cash reserve with the founder.',
    'Ajustar tamaño y ritmo de los bloques para superar el escenario de estrés sin crédito adicional.': 'Adjust block size and pace to get through the stress scenario without additional credit.',
    'Ampliar el compromiso solo si el mismo fundador acepta y queda por escrito.': 'Increase the commitment only if the same founder agrees, in writing.',
    'En una frase': 'In one sentence',
    'Con el 85% del terreno ya pagado, Elysian busca $3,000,000 MXN: $1 M para notaría y permisos, y $2 M para construir la casa demo. El inversionista recibe 15% a 12 meses o 30% a 24 meses, y si no se le liquida en ese plazo, se queda con la casa demo terminada, con valor estimado de $4.0 a $4.5 M.':
      'With 85% of the land already paid, Elysian is raising $3,000,000 MXN: $1 M for the notary and permits, and $2 M to build the demo house. The investor receives 15% at 12 months or 30% at 24 months, and if not paid within that term, keeps the finished demo house, with an estimated value of $4.0 to $4.5 M.',
    'Propuesta preliminar, sujeta a revisión jurídica y notarial. Esta página es informativa y no constituye una oferta pública de valores. Cifras en pesos mexicanos (MXN). Los valores de la casa demo son estimaciones; la cobertura efectiva dependerá del avalúo. ·':
      'Preliminary proposal, subject to legal and notarial review. This page is for information only and is not a public offering of securities. Figures in Mexican pesos (MXN). Demo house values are estimates; actual coverage will depend on the appraisal. ·',
    'Koralion Living · pincali.com (preventa en Puerto Vallarta)': 'Koralion Living · pincali.com (presale in Puerto Vallarta)',
    'NOM-247-SE-2021 · Diario Oficial de la Federación': 'NOM-247-SE-2021 · Diario Oficial de la Federación (Mexico’s official gazette)',
    'Ley del Mercado de Valores, art. 8 · Código Civil del Estado de Jalisco, arts. 2541, 2542 y 2546': 'Securities Market Law (LMV), art. 8 · Civil Code of the State of Jalisco, arts. 2541, 2542 and 2546',
    'SRE · Permiso para fideicomiso sobre inmuebles en zona restringida': 'SRE · Permit for a trust over real estate in the restricted zone'
  };

  const MONTH = (m, f) => f('Month ' + m[1]);
  const RULES = [
    [/^mes (\d+)$/i, MONTH],
    [/^paso (\d+)$/i, (m, f) => f('Step ' + m[1])],
    [/^Bloque (\d+) liberado\. El siguiente vuelve a revisarse\.$/, m => `Block ${m[1]} released. The next one is reviewed again.`],
    [/^(Rosea|Viridis|Caerulea): (.+)\. Ver completa$/, m => `${m[1]}: ${tr(m[2])}. View full size`],
    [/^(Rosea|Viridis|Caerulea), (.+?)(?:: (.+))?\.$/, m => `${m[1]}, ${tr(m[2])}${m[3] ? ': ' + tr(m[3]) : ''}.`]
  ];

  const norm = s => s.replace(/\s+/g, ' ');
  const LOW = new Map(); for (const k in D) LOW.set(norm(k).toLowerCase(), D[k]);
  const isUpper = s => s === s.toUpperCase() && /[A-ZÁÉÍÓÚÑ]{2}/.test(s);
  const adapt = (src, out) => isUpper(src) ? out.toUpperCase() : /^[a-záéíóúñ]/.test(src) ? out.charAt(0).toLowerCase() + out.slice(1) : out;
  const T = s => {
    if (!/[A-Za-zÁ-ú]/.test(s)) return null;
    const k = norm(s);
    if (Object.prototype.hasOwnProperty.call(D, k)) return D[k];
    const low = LOW.get(k.toLowerCase()); if (low !== undefined) return adapt(k, low);
    for (const [re, fn] of RULES) { const m = k.match(re); if (m) return fn(m, out => adapt(k, out)); }
    if (k.includes(' · ')) {
      let hit = false; const parts = k.split(' · ').map(p => { const t = T(p); if (t != null) { hit = true; return t; } return p; });
      if (hit) return parts.join(' · ');
    }
    return null;
  };
  const tr = s => { const t = T(s); return t == null ? s : t; };

  /* each translated text node / attribute remembers its Spanish source and English version */
  const TXT = new WeakMap(), ATT = new WeakMap();
  const skip = el => !el || el.closest('script,style,noscript,[data-lang-toggle],[data-no-i18n]');
  const doText = n => {
    if (skip(n.parentElement)) return;
    const v = n.nodeValue; let r = TXT.get(n);
    if (!r || (v !== r.es && v !== r.en)) {
      const t = v.trim(), en = t ? T(t) : null;
      if (en == null) { TXT.delete(n); return; }
      r = { es: v, en: v.replace(t, en) }; TXT.set(n, r);
    }
    const want = lang === 'en' ? r.en : r.es; if (v !== want) n.nodeValue = want;
  };
  const doAttr = (el, a) => {
    if (skip(el)) return;
    const v = el.getAttribute(a); if (v == null) return;
    let m = ATT.get(el); if (!m) ATT.set(el, m = {});
    let r = m[a];
    if (!r || (v !== r.es && v !== r.en)) {
      const en = T(v.trim()); if (en == null) { delete m[a]; return; }
      r = m[a] = { es: v, en };
    }
    const want = lang === 'en' ? r.en : r.es; if (v !== want) el.setAttribute(a, want);
  };
  const apply = root => {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n = root; n; n = w.nextNode()) {
      if (n.nodeType === 3) doText(n);
      else for (const a of ATTRS) if (n.hasAttribute(a)) doAttr(n, a);
    }
  };

  let mo = null;
  const watch = () => {
    if (mo) return;
    mo = new MutationObserver(recs => { for (const r of recs) {
      if (r.type === 'childList') r.addedNodes.forEach(apply);
      else if (r.type === 'characterData') doText(r.target);
      else doAttr(r.target, r.attributeName);
    } });
    mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  };

  /* the switch: <a data-lang-toggle> shows the other language */
  const css = document.createElement('style');
  css.textContent = '[data-lang-toggle]{opacity:.78}[data-lang-toggle]:hover,[data-lang-toggle]:focus-visible{opacity:1}';
  document.head.appendChild(css);
  const paintToggles = () => document.querySelectorAll('[data-lang-toggle]').forEach(a => {
    const other = lang === 'es' ? 'en' : 'es';
    a.textContent = other.toUpperCase(); a.setAttribute('hreflang', other); a.setAttribute('lang', other);
    a.setAttribute('aria-label', other === 'en' ? 'View in English' : 'Ver en español');
    a.href = '?lang=' + other + location.hash;
  });
  const set = l => {
    lang = l; try { localStorage.setItem(KEY, l); } catch (e) {}
    document.documentElement.lang = l;
    if (new URLSearchParams(location.search).has('lang')) { const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(history.state, '', u); }
    watch(); apply(document.documentElement); paintToggles();
    dispatchEvent(new CustomEvent('langchange', { detail: l }));
  };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('[data-lang-toggle]'); if (!a) return;
    e.preventDefault(); e.stopPropagation(); set(lang === 'es' ? 'en' : 'es');
  }, true);

  window.ElysianLang = { get: () => lang, set, t: tr };
  document.documentElement.lang = lang;
  if (lang === 'en') { watch(); apply(document.documentElement); }
  const ready = () => { paintToggles(); if (lang === 'en') apply(document.documentElement); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
