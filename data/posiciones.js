// ==========================================================================
// BASE DE DATOS DE POSICIONES - INTER LLEIDA MANGRANERS C.F.
// Contiene:
// 1. Perfiles del Modelo de Juego (4P)
// 2. Criterios de Evaluación por Posición
// 3. Fichas de Requisitos por Posición (Técnico, Físico, Táctico)
// ==========================================================================

// 1. Perfiles del Modelo de Juego oficial (Posición, Posesión, Percepción, Presión - 4P)
const GAME_MODEL_PROFILES = {
  "Portero": {
    "offensive": "Inicia la salida estructurada de balón en zona de construcción. Ofrece apoyo constante y línea de pase atrás para los centrales y el doble pivote, asumiendo riesgos controlados y juego de pies preciso raso o a media altura.",
    "defensive": "Gestión activa de la profundidad defensiva actuando como portero-líbero ante balones a la espalda de la línea. Coordina la defensa del área en centros laterales y mantiene comunicación constante para ajustar el bloque."
  },
  "Central": {
    "offensive": "Se abre en amplitud máxima para iniciar la salida estructurada y atraer presión. Conduce en conducción para fijar oponentes directos, busca pases de progresión interior (rompiendo líneas) y realiza cambios de juego largos en diagonal.",
    "defensive": "Protección prioritaria del eje central impidiendo el juego interior rival. Lidera las coberturas defensivas, realiza anticipaciones agresivas y despeja balones de cabeza buscando altura y distancia hacia las bandas."
  },
  "Lateral": {
    "offensive": "Aporta anchura por fuera o se asocia por dentro en el carril interior según el contexto táctico. Realiza doblajes en carrera y desmarques al espacio para colocar centros tensos y peligrosos en la zona de incertidumbre.",
    "defensive": "Cierra y protege el carril exterior. Ejerce presión orientada forzando al extremo rival hacia la banda o hacia su pierna menos hábil. Bascula con la línea defensiva y vigila el segundo palo en centros contrarios."
  },
  "Mediocentro": {
    "offensive": "Base y equilibrio del doble pivote para dar continuidad en salida de balón. Ofrece líneas de pase entre líneas, utiliza dinámicas de tercer hombre para superar la presión y filtra pases verticales rasos para progresar.",
    "defensive": "Protección del eje central cubriendo las espaldas de los interiores e interceptando pases interiores. Activa la presión tras pérdida inmediata en su zona y realiza repliegues rápidos protegiendo el carril central."
  },
  "Extremo": {
    "offensive": "Mantiene amplitud máxima pegado a la línea de cal para estirar la defensa rival. Busca duelos individuales de 1v1 para desbordar por fuera o trazar diagonales de disparo por dentro. Ataca agresivamente el segundo palo.",
    "defensive": "Colabora en la presión orientada en bloque alto o medio sobre la salida rival. Repliega con disciplina para ayudar al lateral de su banda a defender situaciones de doblaje y cierra líneas de pase interiores."
  },
  "Delantero": {
    "offensive": "Referencia de fijación de centrales oponentes y ocupación central del área. Ofrece apoyo de espaldas al arco (juego directo / tercer hombre), realiza desmarques de ruptura en diagonal al primer palo y busca finalizar al primer toque.",
    "defensive": "Primer defensor en bloque alto; inicia la presión orientada para forzar el juego rival hacia las bandas. Realiza una presión tras pérdida asfixiante sobre centrales rivales y repliega al eje central ante superación."
  }
};

// 2. Criterios de evaluación posicional para cada una de las 6 posiciones tácticas
const POSITION_EVALUATION_CRITERIA = {
  "Portero": {
    "technical": [
      { name: "Juego de Pies", desc: "Excelente control y pase corto y medio con ambos perfiles en salida estructurada." },
      { name: "Blocaje y Desvios", desc: "Seguridad en el agarre tanto en tiros rasos como desvios hacia zonas seguras." },
      { name: "Juego Aereo", desc: "Determinacion y salida decidida para blocar o despejar de puños centros colgados." }
    ],
    "physical": [
      { name: "Velocidad de Reaccion", desc: "Reflejos agudos ante tiros a quemarropa y desvios imprevistos en el area." },
      { name: "Agilidad y Coordinacion", desc: "Desplazamientos cortos, caidas laterales y reincorporacion inmediata." },
      { name: "Fuerza Explosiva", desc: "Potencia en el salto vertical y en arrancadas explosivas (portero-libero)." }
    ],
    "tactical": [
      { name: "Posicion", desc: "Colocacion en bisectriz de angulo respecto al balon y altura del bloque defensivo." },
      { name: "Posesion", desc: "Ofrece apoyo constante a centrales y pivotes en salida de balon estructurada." },
      { name: "Percepcion", desc: "Escaneo previo del espacio para detectar el hombre libre en salida de balon." },
      { name: "Presion", desc: "Comunicacion y liderazgo verbal directo para organizar marcas en bloque defensivo." }
    ]
  },
  "Central": {
    "technical": [
      { name: "Salida de Balon", desc: "Precision en pases de progresion (rompiendo lineas) y pases largos diagonales." },
      { name: "Entrada e Intercepcion", desc: "Entrada limpia (tackle) frontal y lateral e intercepcion de pases rasos." },
      { name: "Juego Aereo Defensivo", desc: "Cabezazo potente para despejar balones largos con altura y distancia." }
    ],
    "physical": [
      { name: "Fuerza en Duelos", desc: "Potencia corporal para ganar disputas fisicas y proteger el balon con el cuerpo." },
      { name: "Velocidad de Desplazamiento", desc: "Rapidez en repliegues largos y velocidad de giro de 180 grados ante desmarques." },
      { name: "Resistencia a la Fuerza", desc: "Sostenimiento de la tension muscular en saltos y disputas repetidas." }
    ],
    "tactical": [
      { name: "Posicion", desc: "Amplitud maxima en salida y mantenimiento de la distancia corta entre linea." },
      { name: "Posesion", desc: "Conduccion activa para fijar rivales directos y circular el balon con paciencia." },
      { name: "Percepcion", desc: "Lectura del perfil del delantero y anticipacion del momento de fuera de juego." },
      { name: "Presion", desc: "Entrada agresiva sobre el delantero de espaldas y temporizaciones en inferioridad." }
    ]
  },
  "Lateral": {
    "technical": [
      { name: "Conduccion y Centro", desc: "Control orientado en carrera y centros tensos a la zona de incertidumbre." },
      { name: "Asociacion", desc: "Pase corto preciso y combinaciones rapidas (paredes, tercer hombre) en su banda." },
      { name: "Defensa de Duelos", desc: "Posicionamiento en perfilado defensivo para orientar al rival al exterior." }
    ],
    "physical": [
      { name: "Resistencia Intermitente", desc: "Alta capacidad aerobica para sprints continuados de ida y vuelta (Box-to-Box)." },
      { name: "Aceleracion y Freno", desc: "Arranque explosivo en 0-10 metros y frenadas bruscas con cambio de direccion." },
      { name: "Velocidad de Reaccion", desc: "Reactividad para interceptar pases y reaccionar ante perdidas de su extremo." }
    ],
    "tactical": [
      { name: "Posicion", desc: "Ocupacion del carril exterior para doblar o interior para sumarse a la salida." },
      { name: "Posesion", desc: "Ofrece lineas de pase seguras y decide cuando dar profundidad o conservar." },
      { name: "Percepcion", desc: "Lectura de los desmarques a su espalda y del momento de doblar al extremo." },
      { name: "Presion", desc: "Presion inmediata en cuanto el receptor recibe y basculacion al segundo palo." }
    ]
  },
  "Mediocentro": {
    "technical": [
      { name: "Control y Pase", desc: "Control orientado exquisito y pase raso a uno y dos toques en el eje." },
      { name: "Giro y Regate Corto", desc: "Giro rapido sobre su eje protegiendo la pelota ante presion intensa en espacios." },
      { name: "Tackle e Intercepcion", desc: "Firmeza para robar balones e interceptar pases filtrados centrales." }
    ],
    "physical": [
      { name: "Resistencia Aerobica", desc: "Volumen de carrera manteniendo el rendimiento fisico constante en el eje." },
      { name: "Fuerza en Core", desc: "Estabilidad muscular para proteger el balon y resistir cargas fisicas." },
      { name: "Reaccion Cognitiva", desc: "Agilidad mental para reaccionar y decidir de inmediato tras la perdida." }
    ],
    "tactical": [
      { name: "Posicion", desc: "Posicionamiento equilibrado por delante de los centrales y cobertura central." },
      { name: "Posesion", desc: "Distribucion del juego, tercer hombre y pases verticales que baten lineas." },
      { name: "Percepcion", desc: "Escaneo visual continuo de hombro antes del control para conocer la presion." },
      { name: "Presion", desc: "Direccion de la presion tras perdida y basculacion constante tapando pases." }
    ]
  },
  "Extremo": {
    "technical": [
      { name: "Dribbling y 1v1", desc: "Regate estatico y dinamico, fintas corporales y desborde por banda." },
      { name: "Golpeo y Definicion", desc: "Tiros con rosca al segundo palo y remates directos llegando de banda opuesta." },
      { name: "Centro en Carrera", desc: "Precision tecnica para enviar centros tensos tras superar a su defensor." }
    ],
    "physical": [
      { name: "Velocidad de Aceleracion", desc: "Sprint explosivo y potencia inmediata en los primeros 5-10 metros." },
      { name: "Velocidad Sostenida", desc: "Resistencia a alta velocidad en carreras largas a la espalda defensiva." },
      { name: "Agilidad de Apoyos", desc: "Coordinacion fina de apoyos rapidos para regatear en espacio minimo." }
    ],
    "tactical": [
      { name: "Posicion", desc: "Amplitud maxima pegado a la linea en creacion y diagonal al area en finalizacion." },
      { name: "Posesion", desc: "Atraer defensores para liberar carriles y asociarse con el lateral que dobla." },
      { name: "Percepcion", desc: "Lectura del momento justo para realizar el desmarque de ruptura en diagonal." },
      { name: "Presion", desc: "Repliegue rapido en fase defensiva y apoyo al lateral en doblajes rivales." }
    ]
  },
  "Delantero": {
    "technical": [
      { name: "Finalizacion", desc: "Remates al primer toque con ambos pies y de cabeza con direccion y fuerza." },
      { name: "Juego de Espaldas", desc: "Amortiguacion del balon y apoyos cortos de cara al mediocentro." },
      { name: "Juego Aereo Ofensivo", desc: "Salto potente y cabezazo direccionado ganando la posicion al central." }
    ],
    "physical": [
      { name: "Fuerza de Choque", desc: "Sostener cargas de centrales rivales protegiendo el balon con el cuerpo." },
      { name: "Potencia Corta", desc: "Primeras zancadas explosivas de 3-5 metros para cazar rebotes." },
      { name: "Salto Vertical", desc: "Elevacion y sincronizacion de despegue para dominar duelos aereos." }
    ],
    "tactical": [
      { name: "Posicion", desc: "Fijacion de la pareja de centrales en carril central y ocupacion del area." },
      { name: "Posesion", desc: "Desmarques de apoyo para dar salida en largo y descargar a banda." },
      { name: "Percepcion", desc: "Identificacion de espacios libres en el area rival y sincronizacion del desmarque." },
      { name: "Presion", desc: "Iniciador de la presión orientada para forzar el juego rival hacia las bandas." }
    ]
  }
};

// 3. Fichas de Requisitos por Posición (Técnico, Físico, Táctico)
const POSITION_PROFILES_DATA = {
  Portero: {
    badge: "GK",
    quote: "El portero no es solo el último defensor, sino el iniciador de la fase ofensiva. Su juego con los pies debe ser tan preciso como el de un centrocampista.",
    technical: [
      "<strong>Juego de Pies:</strong> Excelente control y pase corto/medio con ambos perfiles (raso y tenso) para salida limpia.",
      "<strong>Blocaje y Desvíos:</strong> Máxima seguridad de agarre y coordinación para desviar a zonas laterales seguras.",
      "<strong>Juego Aéreo:</strong> Salida decidida y valiente para blocar o despejar con puños bajo oposición física."
    ],
    physical: [
      "<strong>Velocidad de Reacción:</strong> Reflejos extremadamente rápidos en tiros cercanos y segundas acciones.",
      "<strong>Agilidad y Desplazamiento:</strong> Desplazamientos cortos, caídas rápidas y reincorporaciones inmediatas.",
      "<strong>Fuerza Explosiva:</strong> Potencia de salto y arrancadas rápidas para actuar de portero-líbero."
    ],
    tactical: [
      "<strong>Posición:</strong> Colocación en la bisectriz del ángulo y control dinámico de la altura defensiva.",
      "<strong>Posesion:</strong> Ofrecer apoyo en salida estructurada, controlando los ritmos de inicio sin riesgo excesivo.",
      "<strong>Percepción:</strong> Escaneo visual previo para detectar hombres libres y trayectorias largas rivales.",
      "<strong>Presión:</strong> Liderazgo verbal directo para ordenar el bloque defensivo y marcas colectivas."
    ]
  },
  Central: {
    badge: "DEC",
    quote: "Nuestros centrales deben ser valientes para defender hacia adelante y tener la calidad técnica para conducir y romper líneas de presión enemigas.",
    technical: [
      "<strong>Salida de Balón:</strong> Precisión en pase raso filtrado para batir líneas y desplazamientos en diagonal de cambio de orientación.",
      "<strong>Entrada e Intercepción:</strong> Tackle limpio frontal/lateral y lectura veloz para cortar líneas de pase rasas.",
      "<strong>Juego Aéreo Defensivo:</strong> Cabezazo potente y orientado para despejar centros con altura y distancia."
    ],
    physical: [
      "<strong>Fuerza en Duelos:</strong> Potencia corporal en disputas directas de contacto y protección física de balón.",
      "<strong>Velocidad de Repliegue:</strong> Rapidez en carreras largas de retorno y giros veloces de cadera a 180°.",
      "<strong>Resistencia a la Fuerza:</strong> Capacidad para sostener disputas físicas intensas durante los 90 minutos."
    ],
    tactical: [
      "<strong>Posición:</strong> Máxima amplitud en inicio y mantenimiento de distancias cortas entre compañeros de zaga.",
      "<strong>Posesión:</strong> Conducción activa para atraer marcas y liberar compañeros libres por delante.",
      "<strong>Percepción:</strong> Lectura del delantero rival para anticipar su desmarque y control de la línea de fuera de juego.",
      "<strong>Presión:</strong> Acoso inmediato al delantero que recibe de espaldas y temporizaciones en inferioridad."
    ]
  },
  Lateral: {
    badge: "LAT",
    quote: "El lateral es un futbolista de ida y vuelta constante. Aporta la amplitud y profundidad ofensivas, pero con la rigurosidad de ser insuperable en el 1v1 defensivo.",
    technical: [
      "<strong>Conducción y Centro:</strong> Control en carrera veloz y envíos tensos y con rosca a la zona de incertidumbre.",
      "<strong>Asociación:</strong> Paredes, apoyos y pases cortos rápidos con el interior y el extremo de su banda.",
      "<strong>Perfilado Defensivo:</strong> Posicionamiento corporal oblicuo para orientar al rival y robo en el 1v1."
    ],
    physical: [
      "<strong>Resistencia Intermitente:</strong> Capacidad aeróbica (Box-to-box) para sprints repetidos de 30-40 metros en subidas/bajadas.",
      "<strong>Aceleración y Freno:</strong> Gran reactividad de frenado y cambios de dirección bruscos en espacios cortos.",
      "<strong>Velocidad de Reacción:</strong> Rápida detección para interceptar balones profundos a la espalda."
    ],
    tactical: [
      "<strong>Posición:</strong> Ocupación del carril exterior para doblar al extremo, o interiorización como tercer central en salida.",
      "<strong>Posesión:</strong> Línea de pase abierta en banda. Criterio táctico para decidir si progresar o conservar el balón.",
      "<strong>Percepción:</strong> Lectura de desmarques de ruptura contrarios y detección del momento justo para proyectarse al ataque.",
      "<strong>Presión:</strong> Presión inmediata en recepción del extremo par y basculación al segundo palo en ataques opuestos."
    ]
  },
  Mediocentro: {
    badge: "MC",
    quote: "El mediocentro es el cerebro y el termómetro del equipo. Debe gobernar el eje central, dar continuidad a la posesión y actuar como primer escudo defensivo.",
    technical: [
      "<strong>Control y Pase:</strong> Control orientado limpio para salir de presión y pase raso rápido a 1 o 2 toques.",
      "<strong>Giro bajo Presión:</strong> Capacidad de giro a 180° en espacios saturados protegiendo el balón ante marcas estrechas.",
      "<strong>Tackle e Intercepción:</strong> Firmeza física en el robo de balones en el eje central y corte de pases filtrados."
    ],
    physical: [
      "<strong>Resistencia Aeróbica:</strong> Gran volumen de carrera (11-12 km por partido) manteniendo el rendimiento constante.",
      "<strong>Fuerza en Core:</strong> Estabilidad del tren superior como pivote de giro y retención corporal de marcas.",
      "<strong>Reacción Cognitiva:</strong> Velocidad mental y corporal en transiciones defensa-ataque inmediatas."
    ],
    tactical: [
      "<strong>Posición:</strong> Ubicación como salida por delante de centrales y equilibrio táctico para tapar el eje medio.",
      "<strong>Posesión:</strong> Circulación rápida, cambio de orientación y habilitación constante de hombres libres (tercer hombre).",
      "<strong>Percepción:</strong> Escaneo visual constante (mirar por encima del hombro antes de recibir) para evaluar opciones.",
      "<strong>Presión:</strong> Dirección de la contrapresión colectiva tras pérdida e intercepción de líneas de pase rivales."
    ]
  },
  Extremo: {
    badge: "EXT",
    quote: "Desequilibrio, verticalidad y gol. Buscamos extremos eléctricos que ensanchen el campo, encaren con decisión en el 1v1 y pisen el área rival con instinto goleador.",
    technical: [
      "<strong>Dribbling y 1v1:</strong> Regate dinámico en velocidad, amagos y desborde por fuera o diagonal interior.",
      "<strong>Golpeo y Definición:</strong> Tiro con rosca a pierna cambiada e instinto para remates al primer toque en área.",
      "<strong>Centro en Carrera:</strong> Habilidad técnica para centrar con velocidad a la llegada de los delanteros."
    ],
    physical: [
      "<strong>Aceleración Explosiva:</strong> Alta velocidad en los primeros 5-10 metros para zafarse del lateral rival.",
      "<strong>Velocidad Sostenida:</strong> Sprints largos de 20-30 metros atacando el espacio de ruptura profundo.",
      "<strong>Frecuencia de Apoyos:</strong> Coordinación de apoyos rápidos para fintar y desequilibrar en espacios cortos."
    ],
    tactical: [
      "<strong>Posición:</strong> Amplitud máxima ofensiva para estirar la zaga rival, e interiorización veloz en fase de remate.",
      "<strong>Posesión:</strong> Fijación de su par para liberar la subida del lateral o el interior que dobla.",
      "<strong>Percepción:</strong> Lectura del momento óptimo para realizar el desmarque en diagonal a la espalda de centrales.",
      "<strong>Presión:</strong> Presión orientada al inicio de salida del rival y repliegue rápido a bloque medio."
    ]
  },
  Delantero: {
    badge: "DEL",
    quote: "El delantero centro es nuestro primer defensor en bloque alto y el rematador final. Debe combinar la agresividad física para fijar defensas con la finura para asociarse de espaldas.",
    technical: [
      "<strong>Finalización:</strong> Remate intuitivo al primer toque con ambos perfiles y juego de cabeza en el área.",
      "<strong>Juego de Espaldas:</strong> Recepción y retención de balón bajo presión extrema para descarga a segunda línea.",
      "<strong>Juego Aéreo Ofensivo:</strong> Cabezazo potente y direccionado anticipándose a la marca defensiva."
    ],
    physical: [
      "<strong>Fuerza de Choque:</strong> Potencia física para batallar con los centrales rivales y sostener el contacto de espaldas.",
      "<strong>Aceleración de Área:</strong> Arrancada cortísima de 3-5 metros para anticipar rechaces y desmarques cortos.",
      "<strong>Salto Vertical:</strong> Potencia de despegue y suspensión para imponerse en duelos aéreos."
    ],
    tactical: [
      "<strong>Posición:</strong> Fijación axial de centrales y ocupación del primer palo o zona penal en centros laterales.",
      "<strong>Posesión:</strong> Desmarques de apoyo para dar salida en largo y descargar a banda.",
      "<strong>Percepción:</strong> Lectura de trayectorias de centros y anticipación a los perfiles ciegos de defensas.",
      "<strong>Presión:</strong> Iniciador de la presión alta orientada sobre la salida de los centrales contrarios."
    ]
  }
};
