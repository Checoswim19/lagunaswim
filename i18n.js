// Laguna Swim · interruptor de idioma (ES / EN). Sin dependencias.
// Traduce en el navegador el texto fijo de Inicio, Tienda y la barra inferior comparando cada texto
// con el diccionario de abajo. Lo que no está en el diccionario (publicaciones del muro, frases, nombres)
// se queda como está. Para agregar o corregir una traducción, solo edita este diccionario.
(function () {
  'use strict';

  var EN = {
    // ---- Barra inferior ----
    'Inicio': 'Home', 'Competir': 'Compete', 'Tienda': 'Store',

    'Juego gratis': 'Free game', 'Acepto el reto': 'I accept the challenge', 'Ver la tabla': 'See the leaderboard',

    // ---- Portada ----
    'Nuestro primer año.': 'Our first year.', 'Míralo en video.': 'Watch the video.', 'Abrir en TikTok': 'Open in TikTok',
    'Escuela de natación · Torreón': 'Swim school · Torreón',
    'Fuertes': 'Strong', 'y Valientes': 'and Courageous', 'Josué 1:9': 'Joshua 1:9',
    'Clases de natación en Torreón para niños, jóvenes y Masters, con el coach Checo Villarreal.':
      'Swimming lessons in Torreón for kids, teens and Masters, with Coach Checo Villarreal.',
    'Inscríbete ahora': 'Sign up now',
    'Horarios y precios': 'Schedules & prices',
    'años': 'years', 'Nivel 4': 'Level 4', 'sedes': 'venues', 'medallas Panam': 'Pan Am medals',

    // ---- Inicio reorganizado (tipo tienda) ----
    'Clases de natación en Torreón.': 'Swimming lessons in Torreón.',
    'Para niños, jóvenes y Masters, con el coach Checo Villarreal.': 'For kids, teens and Masters, with Coach Checo Villarreal.',
    'Fuertes y Valientes · Josué 1:9': 'Strong and Courageous · Joshua 1:9',
    'Inscríbete': 'Sign up', 'Resultados y rankings': 'Results & rankings', 'Retos y juegos': 'Challenges & games',
    'Resultados y rankings.': 'Results & rankings.', 'Ver rankings y diplomas': 'See rankings & diplomas',
    'Mejores tiempos por año': 'Best times by year', 'Todos los tiempos': 'All time', 'Lo mejor de este año': 'Best of this year', 'Lo mejor del año': 'Best of the year',
    'El tiempo más rápido del equipo en cada prueba. Toca una para ver su ranking.': 'The team\'s fastest time in each event. Tap one to see its ranking.',
    'Femenil': 'Women', 'Varonil': 'Men',
    'Herramientas de entrenamiento': 'Training tools', 'Entreno del día, plan semanal, drills y nadadores': 'Daily workout, weekly plan, drills and swimmers', 'Tu coach': 'Your coach', 'Eventos': 'Events', 'Reto del mes': 'Monthly challenge',
    'Juegos': 'Games', 'Muro': 'Wall',
    'Lo más nuevo.': "What's new.", 'Lo que pasa en el equipo.': "What's happening on the team.",
    '30 años de historia. 1 año de nueva identidad.': '30 years of history. 1 year of a new identity.',
    'El 14 de diciembre celebramos el primer año como Laguna Swim International.': 'On December 14 we celebrate our first year as Laguna Swim International.',
    '1ª Copa Laguna Swim de Aguas Abiertas': '1st Laguna Swim Open Water Cup',
    'Domingo 30 de mayo de 2027 · Presa Francisco Zarco, Lerdo.': 'Sunday, May 30, 2027 · Francisco Zarco Dam, Lerdo.',
    'Ahora en 3D: nada frente a tu cámara y mide tu brazada.': 'Now in 3D: swim in front of your camera and measure your stroke.',
    'Oceanman Gijón, España': 'Oceanman Gijón, Spain',
    '11–12 de septiembre de 2027. Viaja con el equipo.': 'September 11–12, 2027. Travel with the team.',
    'Reto de metros del mes': 'Monthly meters challenge',
    'Sube tus metros cada vez que nades y gana premios por constancia.': 'Log your meters every time you swim and win prizes for consistency.',
    'Horarios y precios.': 'Schedules & prices.', 'Elige tu sede.': 'Pick your venue.',
    'Tu coach.': 'Your coach.', 'Sergio "Checo" Villarreal.': 'Sergio "Checo" Villarreal.',
    'Resultados.': 'Results.', 'Lo que logra el equipo.': 'What the team achieves.',
    'Serial Municipal de Masters de Natación 2026 · Final': '2026 Municipal Masters Swimming Series · Final',
    'Tres campeones de Laguna Swim': 'Three Laguna Swim champions',
    'Campeón varonil 40–44 · 229 puntos': "Men's champion 40–44 · 229 points",
    'Campeona femenil 55–59 · 212 puntos': "Women's champion 55–59 · 212 points",
    'Campeón varonil 45–49 · 201 puntos': "Men's champion 45–49 · 201 points",
    'Fotos de la premiación': 'Awards photos', 'Fotos de la etapa': 'Stage photos',
    'Laguna Swim:': 'Laguna Swim:', '6° lugar general': '6th overall', '· 542 puntos en la etapa.': '· 542 points in the stage.',
    'Acumulado de la temporada:': 'Season total:', '5° general · 7,831 puntos': '5th overall · 7,831 points',
    'Siguiente etapa: Etapa 11 · 28 de noviembre 2026.': 'Next stage: Stage 11 · November 28, 2026.',
    'Próximos eventos.': 'Upcoming events.', 'Compite con el equipo.': 'Compete with the team.',
    'Inscripciones abiertas desde el 15 de octubre': 'Registration open since October 15',
    'Playa de San Lorenzo, Gijón, Asturias · Próximo viaje internacional del equipo': 'San Lorenzo Beach, Gijón, Asturias · The team\'s next international trip',
    'Viaja con el equipo.': 'Travel with the team.', 'Busca tu vuelo a la competencia.': 'Find your flight to the meet.',
    'Busca tu vuelo desde Torreón o desde Monterrey: tú decides cuál sale mejor.': 'Search flights from Torreón or Monterrey: you decide which works best.',
    'Desde Torreón (TRC)': 'From Torreón (TRC)', 'Desde Monterrey (MTY)': 'From Monterrey (MTY)',
    'Sube tus metros cada vez que nades.': 'Log your meters every time you swim.',
    'Premio a los más constantes y a los que más metros naden en el mes.': 'Prizes for the most consistent swimmers and for those who swim the most meters in the month.',
    'Más metros': 'Most meters', 'Más constantes': 'Most consistent',
    'Juega y compite.': 'Play & compete.', 'Desde tu celular.': 'From your phone.',
    'Patrocinadores.': 'Sponsors.', 'Gracias por su apoyo.': 'Thank you for your support.',
    'Únete al equipo.': 'Join the team.', 'Entrena, compite y viaja.': 'Train, compete and travel.',
    'Diploma del equipo para compartir': 'Team diploma to share',

    // ---- Aniversario ----
    '30 años de historia ·': '30 years of history ·', '1 año de nueva identidad': '1 year of a new identity',
    'El equipo Laguna Swim tiene una historia de aproximadamente 30 años formando nadadores en La Laguna. El 14 de diciembre de 2025 comenzó una nueva etapa bajo el nombre y la identidad de Laguna Swim International. Gracias por ser parte de este nuevo capítulo.':
      'The Laguna Swim team has a history of about 30 years developing swimmers in La Laguna. On December 14, 2025 a new chapter began under the name and identity of Laguna Swim International. Thank you for being part of this new chapter.',
    '30 años formando nadadores. 1 año como Laguna Swim International.': '30 years developing swimmers. 1 year as Laguna Swim International.',
    'días': 'days', 'horas': 'hours', 'seg': 'sec',

    // ---- Frase ----
    'Frase': 'Quote', 'de la semana': 'of the week', 'Frase de la semana': 'Quote of the week',
    'Compartir en historia': 'Share to story',

    // ---- Horarios y sedes ----
    'Horarios': 'Schedules', 'y sedes': '& venues',
    'Principiantes:': 'Beginners:', '3 veces por semana': '3 times a week',
    '. Mensualidad según la sede.': '. Monthly fee depends on the venue.',
    'MXN al mes': 'MXN per month', 'Apartar lugar': 'Reserve a spot', 'Cómo llegar': 'Get directions',

    // ---- Reto del mes ----
    'Reto de': 'Challenge for', 'este mes': 'this month',
    'Sube tus metros cada vez que nades. Premio a los más constantes y a los que más metros naden en el mes.':
      'Log your meters every time you swim. Prizes for the most consistent and for those who swim the most meters in the month.',
    'Entre todos llevamos': 'Together we have swum', 'sesiones': 'sessions', 'nadadores': 'swimmers',
    '🏊 Más metros': '🏊 Most meters', '🔥 Más constantes': '🔥 Most consistent',
    'Top 10 por metros del mes': 'Top 10 by meters this month',
    'Top 10 más constantes del mes (días nadados)': 'Top 10 most consistent this month (days swum)',
    'Cargando...': 'Loading...', 'Error al cargar': 'Error loading',
    'Nadie ha subido metros este mes. ¡Sé el primero!': 'Nobody has logged meters this month yet. Be the first!',
    'Subir mi entrenamiento': 'Log my workout', 'Ver todos': 'See all',
    'Ruta del Nazas · mi diploma': 'Nazas Route · my diploma',
    'Sin registro: solo tu nombre y tus metros. Constancia = días distintos que nadaste en el mes. Cada entrenamiento te hace avanzar en la Ruta del Nazas.':
      'No sign-up: just your name and your meters. Consistency = distinct days you swam in the month. Every workout moves you forward on the Nazas Route.',

    // ---- Cierre del mes ----
    'Así cerramos': 'How we closed', 'el mes': 'the month',
    'Esto lograron nuestros nadadores. ¡Gracias por cada brazada!': 'This is what our swimmers achieved. Thank you for every stroke!',
    'Entre todos nadamos': 'Together we swam', 'Podio de metros': 'Meters podium',
    'Subir mis metros de noviembre': 'Log my November meters',
    'Los números pueden cambiar: puedes subir tus metros de noviembre hasta hoy a las 12 de la noche.':
      'Numbers may change: you can log your November meters until midnight tonight.',

    // ---- Juegos ----
    'Juega': 'Play', 'y compite': '& compete',
    'Novedad del equipo': 'Team news', 'Reto 50 m libre': '50 m Freestyle Challenge',
    'Ahora en 3D. Nada frente a tu cámara en una alberca olímpica y recibe un informe técnico: amplitud, simetría y ángulo de codo. También hay dorso, pecho, mariposa y duelos 1 contra 1.':
      'Now in 3D. Swim in front of your camera in an Olympic pool and get a technical report: stroke reach, symmetry and elbow angle. Backstroke, breaststroke, butterfly and 1-on-1 duels are also available.',
    'Jugar ahora': 'Play now', 'Ver ranking': 'See ranking',
    'Ahora en 3D: siete contra siete, torneo por países, penales y repetición de goles.': 'Now in 3D: seven a side, country tournament, penalties and goal replays.',
    'Tabla de Aguas abiertas': 'Open water leaderboard', 'Los mejores tiempos del mes en cada distancia.': 'Best times of the month at each distance.',
    'Aguas abiertas': 'Open water', 'Nuevo': 'New',
    'Ahora en 3D: cinco distancias, de 300 m a la Gran Travesía 10K, y tabla de mejores tiempos.': 'Now in 3D: five distances, from 300 m to the 10K Great Crossing, plus a best-times board.',
    'Partido internacional con salida oficial, tomas de tiro en primera persona y duelo 1v1 en línea.':
      'International match with official start, first-person shot cameras and online 1v1 duels.',
    'Cronómetro en vivo': 'Live stopwatch',
    'Cronómetro multi-carril para competencias: salida simultánea, un dispositivo por carril y monitor central.':
      'Multi-lane stopwatch for competitions: simultaneous start, one device per lane and a central monitor.',

    // ---- Eventos ----
    'Próximos': 'Upcoming', 'eventos': 'events',
    'El equipo en Oceanman Cozumel.': 'The team at Oceanman Cozumel.',
    'Inscripciones desde el 15 de octubre': 'Registration open since October 15',
    '1ª Copa Laguna Swim de Aguas Abiertas': '1st Laguna Swim Open Water Cup',
    'Domingo 30 de mayo · 2027': 'Sunday, May 30 · 2027',
    'Presa Francisco Zarco, Lerdo · 3 km · 1.5 km · Aletas · 500 m infantil': 'Francisco Zarco Dam, Lerdo · 3 km · 1.5 km · Fins · 500 m kids',
    'Próximo viaje internacional': 'Next international trip',
    '🇪🇸 Oceanman Gijón, España': '🇪🇸 Oceanman Gijón, Spain',
    '11–12 de septiembre · 2027': 'September 11–12 · 2027',
    'Playa de San Lorenzo, Gijón, Asturias · Equipo Laguna Swim': 'San Lorenzo Beach, Gijón, Asturias · Laguna Swim Team',
    'Quiero ir · Escríbele al coach': 'I want to go · Message the coach',
    'Vamos como equipo Laguna Swim. Antes de inscribirte, ponte de acuerdo con el Coach Checo.':
      'We go as Team Laguna Swim. Before registering, talk to Coach Checo.',

    // ---- Vuelos ----
    'Viaja con': 'Travel with',
    '¿Viajamos a competencia? Busca tu vuelo desde Torreón o desde Monterrey: tú decides cuál sale mejor.':
      'Traveling to a competition? Search your flight from Torreón or from Monterrey: you decide which works better.',
    '✈️ Desde Torreón (TRC)': '✈️ From Torreón (TRC)', '✈️ Desde Monterrey (MTY)': '✈️ From Monterrey (MTY)',
    'Buscador de vuelos verificado por Aviasales / Travelpayouts. Es un enlace de afiliado: si compras por aquí, Laguna Swim recibe una pequeña comisión, sin costo extra para ti.':
      'Flight search verified by Aviasales / Travelpayouts. This is an affiliate link: if you book here, Laguna Swim receives a small commission at no extra cost to you.',

    // ---- Resultados ----
    'Resultados': 'Latest', 'recientes': 'results',
    'Serial de Escuelas de Natación de La Laguna 2026': 'La Laguna Swim Schools Series 2026',
    'Etapa 10 — La Jabonera · 7 de noviembre 2026': 'Stage 10 — La Jabonera · November 7, 2026',
    '6° lugar general': '6th overall', '· 542 puntos en la etapa': '· 542 points in the stage',
    'Acumulado temporada:': 'Season total:', '5° general · 7,831 puntos': '5th overall · 7,831 points',
    '📸 Fotos de la etapa': '📸 Stage photos', 'Las fotos aparecerán aquí': 'Photos will appear here', '+ Subir fotos': '+ Upload photos',
    'Siguiente etapa: Etapa 11 · 28 de noviembre 2026': 'Next stage: Stage 11 · November 28, 2026',
    '🏆 Serial Municipal de Masters de Natación 2026 — Final': '🏆 2026 Municipal Masters Swimming Series — Final',
    '¡Tres campeones de Laguna Swim!': 'Three Laguna Swim champions!',
    'CAMPEÓN varonil 40–44 · 229 puntos': "MEN'S CHAMPION 40–44 · 229 points",
    'CAMPEONA femenil 55–59 · 212 puntos': "WOMEN'S CHAMPION 55–59 · 212 points",
    'CAMPEÓN varonil 45–49 · 201 puntos': "MEN'S CHAMPION 45–49 · 201 points",
    '📸 Fotos de la premiación': '📸 Awards photos',
    'Los resultados de cada etapa se irán publicando aquí conforme avance la temporada.': 'Results for each stage will be posted here as the season goes on.',

    // ---- Muro, coach, patrocinadores, únete ----
    'Lo último': 'Latest', 'del muro': 'from the wall', 'Ver todo el muro': 'See the whole wall',
    'Tu': 'Your',
    'ASCA Level 4 Certified · Lic. en Acondicionamiento Físico · 30 años entrenando en La Laguna.':
      'ASCA Level 4 Certified · B.Sc. in Physical Conditioning · 30 years coaching in La Laguna.',
    '30 años formando nadadores en La Laguna': '30 years developing swimmers in La Laguna',
    'años de experiencia': 'years of experience', 'medallas panamericanas': 'Pan American medals', 'mundiales': 'world championships',
    'Conoce al coach': 'Meet the coach',
    'Nuestros': 'Our', 'patrocinadores': 'sponsors',
    'Gracias a ellos hacemos crecer la natación en La Laguna. Tócalos para conocerlos.': 'Thanks to them we grow swimming in La Laguna. Tap to meet them.',
    'Únete': 'Join', 'al equipo': 'the team',
    'Después del entrenamiento.': 'After practice.', 'En Cozumel, con la playera del equipo.': 'In Cozumel, wearing the team shirt.',
    'Entrena': 'Train', 'Masters · Juvenil · Infantil': 'Masters · Youth · Kids',
    'Compite': 'Compete', 'Rankings y eventos internacionales': 'Rankings and international events',
    'Equipo · Libros · Viajes Oceanman': 'Gear · Books · Oceanman Trips',
    'Muro': 'Wall', 'Noticias, tips y reseñas': 'News, tips and reviews',
    'Contacto': 'Contact', 'Inscríbete por WhatsApp · 871 316 4850': 'Sign up via WhatsApp · 871 316 4850',
    'Vive': 'Live', 'el equipo': 'the team', 'Retos, eventos y comunidad Laguna Swim.': 'Challenges, events and the Laguna Swim community.',
    'Fuertes y Valientes — Josué 1:9': 'Strong and Courageous — Joshua 1:9',

    // ---- Tienda: equipo recomendado ----
    'Tienda digital': 'Digital store',
    '🥽 Equipo recomendado por el coach': '🥽 Coach-recommended gear',
    '🎁 Regalos de Navidad: el equipo que usamos': '🎁 Christmas gifts: the gear we use',
    'Lo que uso y recomiendo a mis nadadores. Compras en Mercado Libre. Revisa el tiempo de entrega antes de comprar.': 'What I use and recommend to my swimmers. Purchases on Mercado Libre. Check the delivery time before you buy.',
    'Regalos de Navidad para nadadores': 'Christmas gifts for swimmers',
    'Entrena en seco': 'Dryland training', 'Más fuertes en 2027': 'Stronger in 2027',
    'Tu plan en seco, yoga y 10 minutos de calentamiento antes de nadar.': 'Your dryland plan, yoga and a 10-minute warm-up before you swim.',
    'Tu diploma de fundador 2026': 'Your 2026 founder diploma',
    'Escribe tu nombre y descarga todo lo que nadaste este año con Laguna Swim.': 'Type your name and download everything you swam this year with Laguna Swim.',
    'Goggles, snorkel, parka, mochila y más: lo que usamos en el equipo.': 'Goggles, snorkel, parka, backpack and more: what we use on the team.',
    'Lo que uso y recomiendo a mis nadadores. Compras en Mercado Libre.': 'What I use and recommend to my swimmers. Purchases on Mercado Libre.',
    'Goggles Escualo Connor (espejo)': 'Escualo Connor goggles (mirrored)',
    'Lentes espejo que reducen el brillo, ideales para entrenar y competir. Todos los niveles. 4.7 ★ · +500 vendidos':
      'Mirrored lenses that cut glare, great for training and racing. All levels. 4.7 ★ · 500+ sold',
    'Goggles Arena Python (espejo plateado)': 'Arena Python goggles (silver mirror)',
    'Marca Arena, lente espejo plateado. Una opción un escalón arriba para quien compite. 4.8 ★ · +100 vendidos':
      'Arena brand, silver mirrored lens. A step up for those who compete. 4.8 ★ · 100+ sold',
    'Goggles Arena Cobra Ultra Swipe': 'Arena Cobra Ultra Swipe goggles',
    'Goggles de competencia Arena, lente espejo plateado, para quien quiere el equipo de carrera.':
      'Arena racing goggles with a silver mirrored lens, for those who want race-level gear.',
    'Snorkel frontal de entrenamiento': 'Front snorkel for training',
    'Te deja concentrarte en la posición del cuerpo y la brazada sin girar la cabeza a respirar. 4.8 ★ · +100 vendidos':
      'Lets you focus on body position and stroke without turning your head to breathe. 4.8 ★ · 100+ sold',
    'Boya de seguridad para aguas abiertas': 'Open water safety buoy',
    'Te hace visible para botes y otros nadadores, y sirve de apoyo para descansar. Indispensable en presa o mar.':
      'Makes you visible to boats and other swimmers, and works as a support to rest. Essential in a dam or the sea.',
    'Zapatos para agua': 'Water shoes',
    'Para caminar en la orilla y el muelle sin resbalar ni lastimarte los pies, útiles en aguas abiertas y en la presa. Adultos e infantil. 4.7 ★ · +10 mil vendidos':
      'To walk on the shore and the pier without slipping or hurting your feet, useful in open water and at the dam. Adults and kids. 4.7 ★ · 10,000+ sold',
    'Mochila de malla para alberca': 'Mesh pool backpack',
    'La malla ventila el equipo mojado y trae bolsillos para goggles, botella y toalla. 4.6 ★ · +500 vendidas':
      'The mesh ventilates wet gear and it has pockets for goggles, bottle and towel. 4.6 ★ · 500+ sold',
    'Toalla de microfibra': 'Microfiber towel',
    'De secado rápido y compacta: cabe en la mochila con su estuche. 4.9 ★ · +10 mil vendidas':
      'Quick-drying and compact: fits in your bag with its pouch. 4.9 ★ · 10,000+ sold',
    'Parka de natación (marino)': 'Swim parka (navy)',
    'Larga, con capucha y forro, para no enfriarte entre series ni al salir del agua. Hombre y mujer. 4.8 ★ · +1000 vendidas':
      "Long, hooded and lined, so you don't get cold between sets or after leaving the water. Men and women. 4.8 ★ · 1,000+ sold",
    'Ver': 'View',
    'Algunos son enlaces de afiliado: si compras por aquí, Laguna Swim recibe una pequeña comisión de Mercado Libre, sin costo extra para ti.':
      'Some are affiliate links: if you buy through here, Laguna Swim receives a small commission from Mercado Libre, at no extra cost to you.',

    // ---- Tienda: libros ----
    '📚 Libros': '📚 Books', 'Libros de Sergio Villarreal - descarga inmediata': 'Books by Sergio Villarreal - instant download',
    'NUEVO': 'NEW', 'NUEVA ED.': 'NEW ED.', '🇲🇽 Espanol': '🇲🇽 Spanish', 'Fisico': 'Print', 'Comprar PDF': 'Buy PDF',
    'Biomecanica Acuatica': 'Biomecánica Acuática (Aquatic Biomechanics)',
    'Ciencia del movimiento humano en piscina y aguas abiertas.': 'The science of human movement in the pool and in open water.',
    'Fuertes y Valientes - Mente de Campeón': 'Fuertes y Valientes - Mente de Campeón (Strong and Courageous - Champion Mindset)',
    'La mente del campeón se entrena. Historias reales y lecciones del agua para forjar carácter dentro y fuera de la alberca.':
      "The champion's mind is trained. Real stories and lessons from the water to build character in and out of the pool.",
    'Padres Campeones': 'Padres Campeones (Champion Parents)',
    'Educa a tus hijos deportistas con amor, sabiduria y diversion.': 'Raise your athlete children with love, wisdom and fun.',
    'Natacion Masters': 'Natación Masters (Masters Swimming)',
    'Guia completa para el exito internacional en el agua.': 'Complete guide to international success in the water.',
    'Laguna Swim Pro - Manual de Certificacion (Nueva edicion)': 'Laguna Swim Pro - Certification Manual (New edition)',
    'Manual del entrenador de natacion: niveles basico, intermedio, avanzado y competicion. 30+ anos de experiencia.':
      'Swim coach manual: basic, intermediate, advanced and competition levels. 30+ years of experience.',
    'Nada, compite y disfruta': 'Nada, compite y disfruta (Swim, Compete and Enjoy)',
    'El camino hacia el exito en natacion master: entrena, compite y disfruta a cualquier edad.':
      'The path to success in Masters swimming: train, compete and enjoy at any age.',
    '100 Consejos de Oro': '100 Consejos de Oro (100 Golden Tips)',
    'El codigo secreto de los negocios que perduran. 100 consejos cortos y practicos.': 'The secret code of businesses that last. 100 short, practical tips.',
    '¿Ya leiste alguno? Tu reseña en Amazon ayuda muchisimo.': 'Already read one? Your Amazon review helps a lot.',
    'Resena Biomecanica': 'Review: Biomechanics', 'Resena Fuertes y Valientes': 'Review: Strong and Courageous',
    'Resena Nada, compite': 'Review: Nada, compite', 'Resena Laguna Swim Pro': 'Review: Laguna Swim Pro',
    'Resena Padres Campeones': 'Review: Padres Campeones', 'Resena 100 Consejos': 'Review: 100 Consejos',

    // ---- Tienda: artículos del equipo ----
    '👕 Articulos del equipo': '👕 Team items', 'Pedidos directos por WhatsApp con Sergio': 'Order directly on WhatsApp with Sergio',
    'Gorra de silicon': 'Silicone cap', 'Logo Laguna Swim - varios colores': 'Laguna Swim logo - several colors', 'Pedir': 'Order',
    'Playera oficial': 'Official shirt', 'Algodon premium - tallas CH a XXL': 'Premium cotton - sizes S to XXL',
    'Traje de bano competencia': 'Racing swimsuit', 'Anticloro - hombre o mujer - tallas a la medida': 'Chlorine-resistant - men or women - made-to-measure sizes',
    'Goggles competencia': 'Racing goggles', 'Anti-fog - lente claro o ahumado': 'Anti-fog - clear or smoked lens',
    'Preguntar por otros articulos': 'Ask about other items',
    'Acceso entrenador': 'Coach access', 'Cerrar sesion': 'Sign out',

    // ---- Meses (nombres que escribe la página) ----
    'enero': 'January', 'febrero': 'February', 'marzo': 'March', 'abril': 'April', 'mayo': 'May', 'junio': 'June',
    'julio': 'July', 'agosto': 'August', 'septiembre': 'September', 'octubre': 'October', 'noviembre': 'November', 'diciembre': 'December'
  };

  // Atributos con texto visible o leído por lectores de pantalla
  var ATTR_EN = {
    'Cuenta regresiva al primer aniversario de la identidad Laguna Swim International': 'Countdown to the first anniversary of the Laguna Swim International identity',
    'Cuenta regresiva Gijón': 'Gijón countdown',
    'Datos del equipo': 'Team facts'
  };
  var ATTRS = ['aria-label'];

  // Frases con números que cambian ("3 días · 5 sesiones")
  var RULES = [
    [/(\d+)\s+días?\b/g, function (m, n) { return n + (n === '1' ? ' day' : ' days'); }],
    [/(\d+)\s+sesion(?:es)?\b/g, function (m, n) { return n + (n === '1' ? ' session' : ' sessions'); }]
  ];

  if (typeof module !== 'undefined' && module.exports) { module.exports = { EN: EN, ATTR_EN: ATTR_EN }; return; }

  var KEY = 'laguna_lang';
  var lang = 'es';
  var hechos = [];          // nodos de texto traducidos: { n: nodo, orig: texto original, en: texto traducido }
  var hechosAttr = [];      // atributos traducidos: { el, attr, orig, en }
  var pendientes = [];
  var temporizador = null;
  var observador = null;

  function traducir(txt) {
    var k = txt.trim();
    if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(EN, k)) return EN[k] === k ? null : EN[k];
    var salida = k;
    RULES.forEach(function (r) { salida = salida.replace(r[0], r[1]); });
    return salida !== k ? salida : null;
  }

  function nodoTexto(n) {
    var raw = n.nodeValue, en = traducir(raw);
    if (en === null) return;
    var ini = raw.match(/^\s*/)[0], fin = raw.match(/\s*$/)[0];
    var nuevo = ini + en + fin;
    if (nuevo === raw) return;
    hechos.push({ n: n, orig: raw, en: nuevo });
    n.nodeValue = nuevo;
  }

  function atributos(el) {
    ATTRS.forEach(function (a) {
      var v = el.getAttribute && el.getAttribute(a);
      if (v && Object.prototype.hasOwnProperty.call(ATTR_EN, v)) {
        hechosAttr.push({ el: el, attr: a, orig: v, en: ATTR_EN[v] });
        el.setAttribute(a, ATTR_EN[v]);
      }
    });
  }

  var OMITIR = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, NOSCRIPT: 1 };
  function recorrer(raiz) {
    if (!raiz) return;
    if (raiz.nodeType === 3) { if (!raiz.parentNode || !OMITIR[raiz.parentNode.nodeName]) nodoTexto(raiz); return; }
    if (raiz.nodeType !== 1 || OMITIR[raiz.nodeName]) return;
    atributos(raiz);
    var w = document.createTreeWalker(raiz, 5 /* texto + elementos */, {
      acceptNode: function (n) {
        if (n.nodeType === 1) return OMITIR[n.nodeName] ? 2 /* rechazar rama */ : 1;
        return 1;
      }
    });
    var n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) nodoTexto(n); else atributos(n); }
  }

  function procesarPendientes() {
    temporizador = null;
    var lote = pendientes; pendientes = [];
    if (lang !== 'en') return;
    lote.forEach(function (n) { if (n.isConnected) recorrer(n); });
    if (hechos.length > 4000) hechos = hechos.filter(function (h) { return h.n.isConnected; });
  }

  function iniciarObservador() {
    if (observador || !window.MutationObserver) return;
    observador = new MutationObserver(function (muts) {
      if (lang !== 'en') return;
      muts.forEach(function (m) {
        if (m.type === 'characterData') pendientes.push(m.target);
        else m.addedNodes.forEach(function (n) { pendientes.push(n); });
      });
      if (!temporizador) temporizador = setTimeout(procesarPendientes, 60);
    });
    observador.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function restaurar() {
    hechos.forEach(function (h) { if (h.n.nodeValue === h.en) h.n.nodeValue = h.orig; });
    hechosAttr.forEach(function (h) { if (h.el.getAttribute(h.attr) === h.en) h.el.setAttribute(h.attr, h.orig); });
    hechos = []; hechosAttr = [];
  }

  function pintarBoton() {
    var b = document.getElementById('lang-btn');
    if (!b) return;
    b.textContent = lang === 'en' ? 'ES' : 'EN';
    b.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
    b.setAttribute('title', lang === 'en' ? 'Español' : 'English');
  }

  function setLang(l) {
    lang = l === 'en' ? 'en' : 'es';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    document.documentElement.setAttribute('lang', lang);
    if (lang === 'en') { recorrer(document.body); iniciarObservador(); }
    else { restaurar(); }
    pintarBoton();
  }

  window.setLang = setLang;
  window.toggleLang = function () { setLang(lang === 'en' ? 'es' : 'en'); };

  function arrancar() {
    var pedido = null;
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'es') pedido = q;
      else pedido = localStorage.getItem(KEY);
    } catch (e) {}
    pintarBoton();
    if (pedido === 'en') setLang('en');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();
