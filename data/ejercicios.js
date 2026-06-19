// ==========================================================================
// BASE DE DATOS DE EJERCICIOS POR CRITERIO Y POSICIÓN
// ==========================================================================
const TASKS_BY_CRITERION = {

  // ─────────────── PORTERO ───────────────
  "Portero": {
    "Juego de Pies": {
      taskName: "Circuito de Distribución Estructurada",
      category: "technical",
      methodology: "Triángulo a 3 con un central y un pivote. El portero recibe, controla orientado y distribuye a la zona libre con ambos perfiles. Alternar pase raso (10m) y envío en volea (30m).",
      duration: "15 min",
      volume: "4 series · 8 combinaciones",
      coachFocus: "Exigir pie de apoyo correcto, mirada previa al control y que la devolución sea rasa y tensa hacia el receptor libre. Ninguna pausa entre recepción y envío."
    },
    "Blocaje y Desvios": {
      taskName: "Paradas de Reacción y Blocaje Seguro",
      category: "technical",
      methodology: "Tiros desde 3 ángulos distintos (centro, lateral derecho, lateral izquierdo). Secuencia fija: tiro raso (blocaje), tiro cruzado bajo (desvío a lateral), tiro alto (puños hacia córner).",
      duration: "12 min",
      volume: "3 series · 6 repeticiones dobles",
      coachFocus: "Manos en posición de 'W' siempre en blocajes. En desvíos, dirigir el balón hacia la esquina alejada del área pequeña. Vocalizar '¡Mía!' en cada salida."
    },
    "Juego Aereo": {
      taskName: "Salidas Aéreas con Oposición Pasiva",
      category: "technical",
      methodology: "Centros lanzados desde las dos esquinas con curvatura variable. El portero decide: sale y bloca, o permanece y desvía con el puño. Un jugador neutral genera oposición pasiva.",
      duration: "14 min",
      volume: "5 series · 4 centros por serie",
      coachFocus: "Calcular la trayectoria antes de decidir. El grito de '¡Mía!' debe sonar al decidir la salida, no al llegar. Rodilla arriba al saltar para protegerse del choque."
    },
    "Velocidad de Reaccion": {
      taskName: "Circuito de Reflejos Multi-Estímulo",
      category: "physical",
      methodology: "El portero parte desde el centro de la portería. El lanzador (a 7m) indica con colores (naranja = caída derecha, azul = caída izquierda, rojo = tiro arriba) y lanza inmediatamente. Recuperación completa entre repeticiones.",
      duration: "10 min",
      volume: "4 series · 5 estímulos",
      coachFocus: "El objetivo es reducir el tiempo de reacción entre el estímulo visual y el primer movimiento. No anticipar el estímulo. Medir el tiempo de reacción progresivamente."
    },
    "Agilidad y Coordinacion": {
      taskName: "Escalera de Coordinación + Segunda Acción",
      category: "physical",
      methodology: "Paso rápido por escalera de coordinación (8m), inmediatamente se derrumba al suelo simulando una caída lateral y se recupera a posición de pie en 1 segundo. Al levantarse, interceptar un balón lanzado al suelo.",
      duration: "10 min",
      volume: "3 series · 6 repeticiones",
      coachFocus: "La segunda acción debe ejecutarse con la misma explosividad que la primera. Foco en usar la inercia del cuerpo para levantarse sin perder tiempo. No agarrarse al suelo con ambas manos."
    },
    "Fuerza Explosiva": {
      taskName: "Pliometría de Portero (Saltos + Sprint)",
      category: "physical",
      methodology: "Salto vertical desde posición de gate (como en un saque de esquina), aterrizaje estable, y sprint de 5m hacia el balón lanzado al suelo. Trabajo con vallas bajas para activación de la cadena posterior.",
      duration: "12 min",
      volume: "4 series · 5 repeticiones",
      coachFocus: "El despegue debe ser explosivo y los brazos deben impulsar el salto. En el aterrizaje, exigir rigidez de tobillos y rodillas semiflexionadas. No más de 60s de descanso entre series."
    },
    "Posicion": {
      taskName: "Bisectriz de Ángulo y Altura del Bloque",
      category: "tactical",
      methodology: "Trabajo sin balón: el entrenador mueve un cono (que representa el balón) por distintas zonas. El portero ajusta su posición en bisectriz de ángulo respecto al cono y regula su salida según la distancia. Se mide con cuerdas o conos de referencia.",
      duration: "10 min",
      volume: "2 series · 10 posicionamientos",
      coachFocus: "El portero nunca debe estar en la línea de gol si el balón está en el área rival. Buscar siempre el punto óptimo de bisectriz: ni demasiado adelantado (vulnerable al globo) ni demasiado retrasado (deja ángulos)."
    },
    "Posesion": {
      taskName: "Salida Estructurada en Inferioridad de Presión",
      category: "tactical",
      methodology: "Posesión 4v3 con portero incluido. El portero es la opción de descarga cuando la salida está presionada. Obliga al equipo a explotar al portero como último recurso para rotar la salida.",
      duration: "12 min",
      volume: "3 rondas de 4 min",
      coachFocus: "El portero debe ofrecer siempre la línea de pase (abrir el cuerpo). Penalizar la opción de despejar sin antes buscar la salida por bajo. El portero dirige verbalmente la salida."
    },
    "Percepcion": {
      taskName: "Escaneo Previo en Salida de Balón",
      category: "tactical",
      methodology: "Antes de recibir cada balón, el portero debe vocalizar en voz alta el número de compañeros libres que ve ('¡Dos libres, lateral derecho!'). Se penaliza el control sin escaneo previo con la repetición del ejercicio.",
      duration: "10 min",
      volume: "Integrado en ejercicio posesión",
      coachFocus: "La lectura del juego debe hacerse ANTES del control, no después. Si el portero no verbaliza la lectura, el ejercicio se repite. El objetivo es automatizar el hábito de escaneo continuo."
    },
    "Presion": {
      taskName: "Liderazgo Verbal en Defensa de Área",
      category: "tactical",
      methodology: "Ejercicio de defensa de área en 4v4 + portero. El portero debe dar instrucciones verbales claras en cada acción: 'Marca nº7', '¡Sal!', '¡Línea arriba!', '¡Cubre el palo!'. El entrenador anota siempre las instrucciones dadas.",
      duration: "15 min",
      volume: "2 series de 7 min",
      coachFocus: "Se valora la calidad y precisión de las instrucciones, no solo el volumen. El portero debe dar órdenes concretas, nunca genéricas. Si no habla durante 30 seg, el ejercicio se para."
    }
  },

  // ─────────────── CENTRAL ───────────────
  "Central": {
    "Salida de Balon": {
      taskName: "Pases de Ruptura de Líneas",
      category: "technical",
      methodology: "Ejercicio analítico de pase entre líneas. El central recibe de espaldas al campo propio, se perfila y realiza pase filtrado por el suelo al corredor del extremo o al mediocentro que surge de atrás. Alternando el destino del pase.",
      duration: "12 min",
      volume: "4 series · 6 pases cada perfil",
      coachFocus: "Exigir que el control oriente siempre hacia el campo contrario. El pase debe ser tenso y a ras de suelo para superar la presión rival. Penalizar el pase atrás si había opción vertical."
    },
    "Entrada e Intercepcion": {
      taskName: "Duelos 1v1 Frontales y Laterales",
      category: "technical",
      methodology: "El central parte de un cono a 3m del atacante. El atacante recibe y decide: ir hacia adentro o hacia afuera. El central debe leer la trayectoria y ejecutar el tackle limpio sin falta táctica.",
      duration: "10 min",
      volume: "3 series · 5 duelos por lado",
      coachFocus: "El tackle debe hacerse siempre con la pierna más cercana al balón. El central debe orientar al rival hacia el exterior antes del duelo. Penalizar la entrada precipitada (saltar al rival)."
    },
    "Juego Aereo Defensivo": {
      taskName: "Cabezazos de Despeje con Dirección",
      category: "technical",
      methodology: "Centros lanzados a media y máxima altura desde la esquina. El central debe despejar de cabeza buscando 3 zonas de aterrizaje marcadas: banda derecha, banda izquierda y el punto de penalti (para transición).",
      duration: "12 min",
      volume: "4 series · 6 centros",
      coachFocus: "El despeje debe ser con potencia Y dirección. Prohibido el despeje vertical (balón devuelto al área). El central debe anticipar el salto antes que el delantero. Rodilla arriba al saltar."
    },
    "Fuerza en Duelos": {
      taskName: "Duelos Físicos de Protección Corporal",
      category: "physical",
      methodology: "1v1 donde el atacante intenta ganar la espalda del central en un espacio de 3x3m. El central usa el cuerpo para proteger el balón y orientar al rival. Variante: el central parte con el balón y debe protegerlo 5 segundos.",
      duration: "10 min",
      volume: "4 series · 4 min de trabajo",
      coachFocus: "El cuerpo bajo y el centro de gravedad son clave. Brazo extendido para crear distancia, cadera baja para proteger. No empujar con el brazo directamente (falta). Crear el bloqueo con el cuerpo."
    },
    "Velocidad de Desplazamiento": {
      taskName: "Repliegues y Giros de 180° ante Desmarques",
      category: "physical",
      methodology: "El central parte posicionado. Una señal indica si el atacante (que parte desde atrás) va por la derecha o por la izquierda. El central realiza el giro de 180° y sprint de 10m para anticipar el balón lanzado al espacio.",
      duration: "10 min",
      volume: "3 series · 6 repeticiones",
      coachFocus: "El giro debe ser con el pie más próximo a la dirección del atacante para no perder ángulo. Los primeros 3 pasos del sprint son los más importantes. El central no debe mirar el balón antes de girar."
    },
    "Resistencia a la Fuerza": {
      taskName: "Circuito de Saltos y Disputas Repetidas",
      category: "physical",
      methodology: "Circuito de 6 estaciones de 40 seg: 1) Saltos verticales continuos, 2) Sentadillas en salto, 3) Duelo aéreo con saco, 4) Carrera de escalera, 5) Plancha con empuje, 6) Aceleraciones de 5m. Sin descanso entre estaciones.",
      duration: "15 min",
      volume: "2 vueltas completas al circuito",
      coachFocus: "Mantener la intensidad en las últimas 2 estaciones. El objetivo es reproducir la fatiga del final de los 90 minutos. Cronometrar el tiempo total y buscar mejorarlo progresivamente."
    },
    "Posicion": {
      taskName: "Amplitud Defensiva y Línea de Fuera de Juego",
      category: "tactical",
      methodology: "Ejercicio de 4v4 en bloque bajo. El central recibe información del entrenador sobre cuándo subir la línea y cuando replegar. Trabajo de sincronía entre los dos centrales para mantener la línea.",
      duration: "12 min",
      volume: "3 bloques de 4 min",
      coachFocus: "Los dos centrales deben moverse como una unidad. Prohibido que uno suba y el otro baje. La señal para tirar la línea es cuando el rival tiene la espalda al arco y hay presión al balón."
    },
    "Posesion": {
      taskName: "Conducción para Fijar y Pase en Diagonal",
      category: "tactical",
      methodology: "Posesión 6v4 donde el central puede conducir 5m hacia el interior para atraer presión y liberar al lateral. Una vez que fija al rival con la conducción, ejecuta el cambio de orientación en diagonal.",
      duration: "15 min",
      volume: "3 bloques de 5 min",
      coachFocus: "La conducción es para atraer al rival, no para avanzar. El pase diagonal debe salir cuando el rival se ha comprometido en el pressing. Nunca conducir si el rival está lejos (es inútil)."
    },
    "Percepcion": {
      taskName: "Lectura del Perfil Delantero y Línea Alta",
      category: "tactical",
      methodology: "El entrenador mueve un cono (delantero) a distintas posiciones. El central vocaliza en voz alta el perfil del cono ('¡Espalda al arco!', '¡Puede girar!') y decide si subir la línea o acompañar. Se trabaja con y sin balón.",
      duration: "10 min",
      volume: "Integrado en ejercicios tácticos",
      coachFocus: "El central debe leer el perfil corporal del delantero en tiempo real. Si el delantero tiene la espalda, presión intensa. Si el delantero puede girarse, no entrar y esperar cobertura."
    },
    "Presion": {
      taskName: "Entrada Agresiva en Recepción de Espaldas",
      category: "tactical",
      methodology: "Un pasador envía el balón al delantero de espaldas. El central debe anticipar el momento del envío y llegar al duelo justo cuando el delantero recibe, sin cometer falta. Variante: delay táctico si llega el apoyo.",
      duration: "12 min",
      volume: "4 series · 6 acciones",
      coachFocus: "La presión debe ser agresiva pero controlada. No entrar en el duelo si el central llega tarde (es falta táctica). En esos casos, enseñar el delay: tapar el giro y esperar el apoyo."
    }
  },

  // ─────────────── LATERAL ───────────────
  "Lateral": {
    "Conduccion y Centro": {
      taskName: "Sprint con Conducción y Centro Tenso",
      category: "technical",
      methodology: "El lateral recibe en el extremo de la banda a 30m de la portería, conduce en sprint por el carril exterior y realiza el centro en la zona de córner. Alternar: centro de primera, centro tras un control, centro en carrera máxima.",
      duration: "14 min",
      volume: "4 series · 5 centros cada banda",
      coachFocus: "El centro debe ir tenso a la zona de incertidumbre (entre portero y primer palo o primer y segundo palo). No centrar cruzado al portero. La última zancada antes del centro es la más importante para la precisión."
    },
    "Asociacion": {
      taskName: "Combinaciones de Pared y Tercer Hombre en Banda",
      category: "technical",
      methodology: "Triángulo con el extremo y el mediocentro. El lateral recibe, realiza pared con el extremo (o el mediocentro) y llega al espacio libre. Después, un pase de tercero al lateral que llega en profundidad.",
      duration: "12 min",
      volume: "4 series · 6 combinaciones",
      coachFocus: "El pase de pared debe ser con la primera intención, sin pausa. El lateral debe correr antes de dar el pase para anticipar la llegada al espacio. El tercer hombre debe salir después del segundo toque del primero."
    },
    "Defensa de Duelos": {
      taskName: "Perfilado Defensivo y Orientación al Exterior",
      category: "technical",
      methodology: "1v1 en la banda. El extremo rival recibe y el lateral debe orientarle hacia el exterior (hacia la línea de cal) con el perfilado de su cuerpo. El duel termina cuando el extremo centra o el lateral roba.",
      duration: "12 min",
      volume: "4 series · 5 duelos por banda",
      coachFocus: "El lateral nunca debe dejar que el extremo entre hacia el interior. El perfilado del cuerpo cierra el carril interior. Permanecer de pie el máximo tiempo posible antes de hacer el tackle."
    },
    "Resistencia Intermitente": {
      taskName: "Series de Sprint Box-to-Box",
      category: "physical",
      methodology: "Sprint desde la portería propia hasta el área rival (60m), caminata de vuelta, y nuevo sprint. Simula la actividad real del lateral en partido. Alternar el lado de la carrera.",
      duration: "16 min",
      volume: "6 sprints máximos · Rec. 90 seg",
      coachFocus: "El sprint debe ser máximo desde el primer metro. Cronometrar cada sprint para detectar la caída de rendimiento. Si el tiempo cae más de un 10%, parar el ejercicio para no acumular fatiga innecesaria."
    },
    "Aceleracion y Freno": {
      taskName: "Aceleraciones y Cambios de Dirección Explosivos",
      category: "physical",
      methodology: "Salida desde posición estática, sprint de 10m, frenada brusca, cambio de dirección 90° y nuevo sprint de 5m. El estímulo de cambio de dirección es dado por el entrenador en el momento de la frenada.",
      duration: "10 min",
      volume: "4 series · 6 repeticiones",
      coachFocus: "La frenada debe hacerse con pasos cortos los últimos 2 metros para bajar el centro de gravedad. La reacción al estímulo del entrenador debe ser inmediata. No anticipar la dirección del cambio."
    },
    "Velocidad de Reaccion": {
      taskName: "Reacción a Pérdida del Extremo en Banda",
      category: "physical",
      methodology: "El lateral apoya en posición ofensiva. Señal = el extremo pierde el balón. El lateral debe reaccionar y replegar inmediatamente para cubrir el espacio que dejó. El rival intenta aprovechar la subida del lateral.",
      duration: "10 min",
      volume: "3 series · 6 situaciones",
      coachFocus: "La reacción debe ser automática: al ver que el extremo pierde el balón, el lateral no mira, replega. Los primeros 3 metros de repliegue son los más críticos. No hay que esperar a ver al rival."
    },
    "Posicion": {
      taskName: "Ocupación del Carril Exterior vs. Interior",
      category: "tactical",
      methodology: "El entrenador señala la estructura del rival con tarjetas de colores: si hay extremo fijo (lateral queda exterior), si el extremo se junta interior (lateral sube a dar profundidad exterior). El lateral toma la decisión en tiempo real.",
      duration: "12 min",
      volume: "Integrado en ejercicio de posesión",
      coachFocus: "El lateral nunca debe subir si el extremo ya está en profundidad (se solapan). La regla es: si el extremo está cerrado, el lateral abre. Si el extremo está abierto, el lateral puede entrar."
    },
    "Posesion": {
      taskName: "Decisión: Profundidad vs. Conservación",
      category: "tactical",
      methodology: "Posesión 5v4. El lateral tiene siempre dos opciones: dar profundidad (sprint al espacio) o conservar (dar el pase de apoyo). El entrenador evalúa la calidad de la decisión según el contexto, no el resultado.",
      duration: "15 min",
      volume: "3 bloques de 5 min",
      coachFocus: "Dar profundidad si hay espacio en la espalda del lateral rival y el equipo tiene ventaja. Conservar si el equipo está bajo presión. La decisión correcta es más importante que la ejecución."
    },
    "Percepcion": {
      taskName: "Lectura del Desmarque de Ruptura a la Espalda",
      category: "tactical",
      methodology: "El lateral debe detectar los movimientos del extremo por detrás de su posición y el momento en que el extremo hace el desmarque de ruptura. Cuando lo detecta, realiza el pase al espacio.",
      duration: "10 min",
      volume: "3 series · 6 situaciones",
      coachFocus: "El lateral debe mirar continuamente por encima del hombro para detectar el desmarque. El pase al espacio debe salir antes de que el extremo termine el sprint (anticipación)."
    },
    "Presion": {
      taskName: "Presión Orientada al Extremo + Cobertura del 2o Palo",
      category: "tactical",
      methodology: "El extremo rival recibe en banda. El lateral presiona orientando hacia la línea de cal (cierre del interior). En situación de centro rival desde el lado contrario, el lateral bascule al segundo palo.",
      duration: "12 min",
      volume: "3 bloques de 4 min",
      coachFocus: "La presión orientada closes the interior carril and forces the center. En basculación, el lateral debe llegar al segundo palo ANTES del centro, no después. La velocidad de basculación es crítica."
    }
  },

  // ─────────────── MEDIOCENTRO ───────────────
  "Mediocentro": {
    "Control y Pase": {
      taskName: "Pase a Uno y Dos Toques en el Eje",
      category: "technical",
      methodology: "Rondo 4v2 en espacio reducido (8x8m). El mediocentro solo puede dar toques a 1 o máximo 2. Se penaliza el tercer toque con pérdida. Se exige control orientado siempre abriendo el cuerpo al campo.",
      duration: "15 min",
      volume: "3 rondas de 5 min",
      coachFocus: "El control orientado debe dejar el balón ya en la dirección del siguiente pase. El apoyo del pie libre debe estar paralelo al destino del pase. Penalizar los controles que cierran el cuerpo al rival."
    },
    "Giro y Regate Corto": {
      taskName: "Giro Protegido y Salida de Presión",
      category: "technical",
      methodology: "El mediocentro recibe en el eje con un rival detrás (presión simulada). Debe realizar un giro protegido (roulette, giro de Cruyff, o escorpión) y superar la línea de presión en 1 segundo antes de pasar.",
      duration: "12 min",
      volume: "4 series · 6 giros",
      coachFocus: "El cuerpo bajo y la protección del balón con el brazo son esenciales. El giro debe ser en el momento en que el rival se acerca, no cuando ya está encima. Exigir que el giro salga hacia el espacio libre."
    },
    "Tackle e Intercepcion": {
      taskName: "Intercepción de Pases Interiores",
      category: "technical",
      methodology: "El rival intenta filtrar pases horizontales o verticales por el carril central. El mediocentro parte en posición neutral y debe anticipar el pase (lectura del pie del pasador) para interceptar antes de que llegue al receptor.",
      duration: "10 min",
      volume: "3 series · 6 situaciones",
      coachFocus: "La intercepción se realiza al leer el pie de apoyo del pasador, no al ver el balón salir. El mediocentro debe estar en posición de 'sombra' (ocultando la línea de pase) para forzar el error."
    },
    "Resistencia Aerobica": {
      taskName: "Carrera Táctica con Balón a Alta Intensidad",
      category: "physical",
      methodology: "Partido condicionado en espacio grande (30x25m). El mediocentro no puede parar más de 3 segundos sin moverse. El entrenador cronometra la distancia total cubierta y la compara con sesiones anteriores.",
      duration: "18 min",
      volume: "2 bloques de 9 min · Rec. 3 min",
      coachFocus: "Mantener el ritmo de carrera en los últimos 3 minutos de cada bloque. Monitorizar las pulsaciones: deben mantenerse por encima de 140bpm. Valorar la calidad de las decisiones en los minutos finales."
    },
    "Fuerza en Core": {
      taskName: "Protección de Balón y Pivote de Cadera",
      category: "physical",
      methodology: "El mediocentro recibe con un rival por detrás empujando. Debe proteger el balón usando los brazos abiertos (escudo) y girarse sobre la cadera para perfilarse. El rival aplica presión física constante.",
      duration: "10 min",
      volume: "3 series · 5 repeticiones por lado",
      coachFocus: "Los brazos extendidos crean la barrera física. La cadera baja es el pivote del giro. No usar los codos para empujar (falta). El objetivo es crear espacio corporal, no empujar al rival."
    },
    "Reaccion Cognitiva": {
      taskName: "Transición Defensa-Ataque en 2 Segundos",
      category: "physical",
      methodology: "Posesión en bloque medio. Cuando el rival pierde el balón, el mediocentro tiene 2 segundos para decidir: pressing alto, preservar posición, o iniciar la contra. Se da señal de pérdida con silbato.",
      duration: "12 min",
      volume: "3 bloques de 4 min",
      coachFocus: "La decisión debe tomarse en el momento del silbato, no después. Penalizar la indecisión (quedarse parado). No hay una sola decisión correcta: se valora la calidad del razonamiento según el contexto."
    },
    "Posicion": {
      taskName: "Cobertura Central Ante Penetraciones del Rival",
      category: "tactical",
      methodology: "El equipo rival intenta atacar por el eje central. El mediocentro debe posicionarse siempre entre el balón y la portería, cerrando el carril de pase más peligroso. Si el rival pasa la línea, el mediocentro tapa el espacio detrás.",
      duration: "12 min",
      volume: "3 bloques de 4 min",
      coachFocus: "El mediocentro nunca debe dejar que el balón pase por su zona sin una cobertura. La posición correcta es siempre 'entre el balón y el arco'. Penalizar las coberturas tardías."
    },
    "Posesion": {
      taskName: "Distribución del Juego y Tercer Hombre",
      category: "tactical",
      methodology: "Posesión 6v4 donde el mediocentro es el eje distribuidor. Debe hacer mínimo 2 pases de 'tercer hombre' por ronda: recibir, dar, recibir devuelta, y progresar. Se premia el pase que bate la línea de presión.",
      duration: "15 min",
      volume: "3 rondas de 5 min",
      coachFocus: "El tercer hombre debe ofrecerse con la espalda al rival para que el pasador lo vea. El mediocentro no debe retener el balón más de 2 toques. Buscar el desequilibrio con el pase vertical, no con la conducción."
    },
    "Percepcion": {
      taskName: "Escaneo de Hombro Antes de Cada Control",
      category: "tactical",
      methodology: "En todas las posesiones de este día, se coloca un observador que cuenta las veces que el mediocentro mira por encima del hombro antes de recibir. Se exige mínimo 1 escaneo antes de cada control.",
      duration: "Integrado en todas las posesiones",
      volume: "Control durante 20 min de ejercicio",
      coachFocus: "El hábito del escaneo debe automatizarse. El mediocentro debe saber qué hay a su espalda ANTES de controlar. Si no escanea, el ejercicio se para y se reinicia. Objetivo: 100% de controles con escaneo previo."
    },
    "Presion": {
      taskName: "Pressing Coordinado Tras Pérdida y Tapado de Lineas",
      category: "tactical",
      methodology: "Al perder el balón, el mediocentro lidera la presión inmediata sobre el rival que recibe en el eje central. Debe dirigir verbalmente al equipo: '¡Presión!', '¡Línea!', '¡Tapa el interior!'.",
      duration: "12 min",
      volume: "3 bloques de 4 min de presión activa",
      coachFocus: "El mediocentro no es el que presiona directamente: es el que organiza la presión. Su labor es tapar el pase de salida más peligroso del rival mientras un compañero presiona al portador."
    }
  },

  // ─────────────── EXTREMO ───────────────
  "Extremo": {
    "Dribbling y 1v1": {
      taskName: "Circuito de Desborde 1v1 en Banda",
      category: "technical",
      methodology: "El extremo recibe en banda con un lateral rival enfrente. Alterna: finta de velocidad (amago de cambio de ritmo), finta de cuerpo (cambio de dirección) y desborde por dentro en diagonal. Cada repetición termina con un centro o tiro.",
      duration: "15 min",
      volume: "4 series · 5 repeticiones por banda",
      coachFocus: "El amago debe ser convincente para que el defensor se mueva. Si el defensor no reacciona al amago, no funciona: buscar otro tipo. El desborde final debe hacerse a máxima velocidad para alejar al rival."
    },
    "Golpeo y Definicion": {
      taskName: "Remate con Rosca al Palo Largo",
      category: "technical",
      methodology: "El extremo recibe el balón abierto en la banda (perfil cambiado). Realiza 1-2 toques de control orientado hacia el interior y dispara al palo largo con el perfil externo (con rosca). Variante: llegada desde banda contraria para rematar a primer toque.",
      duration: "14 min",
      volume: "4 series · 6 tiros",
      coachFocus: "El tiro debe buscar siempre el palo más alejado del portero (palo largo). La rosca se genera con el perfil exterior del pie. Penalizar los tiros al centro del arco o al cuerpo del portero."
    },
    "Centro en Carrera": {
      taskName: "Centro a Primera tras Desborde",
      category: "technical",
      methodology: "El extremo recibe en profundidad, supera al lateral simulado (cono/muñeco) y centra de primera a una zona marcada del área (primer palo, segundo palo, o penalti). Sin detener el sprint entre la recepción y el centro.",
      duration: "12 min",
      volume: "4 series · 5 centros por banda",
      coachFocus: "El centro debe salir del pie interior para que vaya hacia el área (no hacia la línea de cal). El extremo no debe mirar el área al centrar: ya debe saber dónde están los compañeros antes de llegar al punto de centro."
    },
    "Velocidad de Aceleracion": {
      taskName: "Sprints Explosivos de 0 a 10 Metros",
      category: "physical",
      methodology: "Sprint de 10m desde posición estática. Variante 1: de pie. Variante 2: de rodillas. Variante 3: tras un movimiento lateral de 2 pasos. Medir el tiempo de cada sprint con cronómetro manual.",
      duration: "12 min",
      volume: "5 series · 5 sprints · Rec. 60 seg",
      coachFocus: "Los primeros 3 pasos son los más importantes. Inclinación del tronco hacia adelante en el arranque. Los brazos impulsan el sprint (movimiento potente de brazos). No levantarse demasiado pronto en el sprint."
    },
    "Velocidad Sostenida": {
      taskName: "Carreras Largas a la Espalda Defensiva",
      category: "physical",
      methodology: "Sprint de 30m a máxima velocidad desde parado (simula el desmarque de ruptura diagonal al espacio libre). Recuperación caminando. Medir el tiempo de cada sprint y buscar mantener la velocidad máxima.",
      duration: "12 min",
      volume: "6 sprints de 30m · Rec. 2 min",
      coachFocus: "El extremo debe mantener la forma técnica del sprint: rodillas altas, zancada amplia, brazos en 90°. Si la forma técnica cae en los últimos 10m, parar. Buscar que la velocidad máxima no caiga más de un 5%."
    },
    "Agilidad de Apoyos": {
      taskName: "Escalera de Coordinación + Regate Reactivo",
      category: "physical",
      methodology: "El extremo ejecuta la escalera de coordinación a máxima velocidad (4 tipos: paso lateral, doble paso, cruzado y paso alterno) y al salir, reacciona al movimiento del defensor (que decide la dirección) para regatearle.",
      duration: "12 min",
      volume: "3 series · 5 secuencias",
      coachFocus: "La frecuencia de apoyos en la escalera debe ser máxima. Al salir de la escalera, el extremo debe leer el cuerpo del defensor y actuar en 0.5 seg. No dudar al salir de la escalera."
    },
    "Posicion": {
      taskName: "Amplitud Máxima y Diagonal de Finalización",
      category: "tactical",
      methodology: "En posesión, el extremo practica dos posiciones según la fase: 1) Pegado a la línea de cal (amplitud máxima en creación), 2) Diagonal al primer palo (en finalización con centro). El entrenador señala la fase con una tarjeta.",
      duration: "12 min",
      volume: "Integrado en ejercicio de posesión",
      coachFocus: "El extremo nunca debe estar en la misma zona que el lateral. La regla: si el lateral está arriba, el extremo se cierra. Si el lateral está atrás, el extremo se abre. Penalizar las posiciones duplicadas."
    },
    "Posesion": {
      taskName: "Atracción del Lateral y Liberación del Interior",
      category: "tactical",
      methodology: "El extremo recibe con el lateral rival encima. Su objetivo no es desbordar: es atraer al lateral y dar el balón al mediocentro o interior que aparece por dentro. Se evalúa cuántas veces logra liberar al compañero.",
      duration: "15 min",
      volume: "3 bloques de 5 min",
      coachFocus: "El extremo debe encarar al lateral (no girar de espaldas) para atraerle. Cuando el lateral se compromete, el pase interior debe salir inmediatamente. El extremo que siempre dribla solo no ayuda al equipo."
    },
    "Percepcion": {
      taskName: "Lectura del Desmarque de Ruptura Propio",
      category: "tactical",
      methodology: "El extremo trabaja SIN balón. Debe identificar el momento exacto en que el mediocentro tiene el balón y está orientado para filtrar el pase, y en ese momento (no antes, no después) realizar el desmarque diagonal.",
      duration: "10 min",
      volume: "3 series · 8 desmarques",
      coachFocus: "El desmarque prematuro quema el espacio. El desmarque tardío pierde el timing del pase. El extremo debe leer el pie de apoyo del mediocentro (cuando gira hacia el extremo) para iniciar el desmarque."
    },
    "Presion": {
      taskName: "Repliegue Disciplinado y Cierre del Interior",
      category: "tactical",
      methodology: "Al perder el balón en banda, el extremo no persigue al rival: repliega hacia el interior para cerrar la línea de pase central del rival. El lateral cubre la banda. El extremo forma el bloque con el mediocentro.",
      duration: "10 min",
      volume: "3 bloques de 3 min",
      coachFocus: "El repliegue no es opcional: es el primer gesto defensivo del extremo. Penalizar al extremo que persigue al lateral rival y deja abierto el carril interior. El interior cerrado es más valioso que la persecución."
    }
  },

  // ─────────────── DELANTERO ───────────────
  "Delantero": {
    "Finalizacion": {
      taskName: "Remates al Primer Toque de Ambos Pies",
      category: "technical",
      methodology: "Centro desde la derecha → remate con la izquierda. Centro desde la izquierda → remate con la derecha. Centro al primer palo → anticipación de cabeza. Alterna los tres tipos en series continuas. El portero no puede moverse hasta que el balón sale del pié del lanzador.",
      duration: "15 min",
      volume: "5 series · 6 remates",
      coachFocus: "El remate a primer toque no necesita control: el cuerpo ya debe estar orientado al destino. El tiro debe buscar la esquina opuesta al portero. No buscar la potencia: buscar la precisión y la colocación."
    },
    "Juego de Espaldas": {
      taskName: "Control y Descarga de Espaldas al Arco",
      category: "technical",
      methodology: "El mediocentro envía el balón al delantero de espaldas. El delantero controla (pecho, muslo, o pie), protege con el cuerpo y devuelve de primera al mediocentro que llega por detrás. Variante: girar y disparar si el espacio lo permite.",
      duration: "12 min",
      volume: "4 series · 6 recepciones",
      coachFocus: "El delantero debe pedir el balón al pie, no al espacio (para conservar). El control debe amortiguar el balón hacia el cuerpo. La descarga de primera debe ser siempre al pie del que llega de atrás, no al espacio."
    },
    "Juego Aereo Ofensivo": {
      taskName: "Cabezazos al Primer Palo con Anticipación",
      category: "technical",
      methodology: "Centros lanzados desde la banda con el delantero marcado. El delantero debe anticiparse al defensor para rematar de cabeza al primer palo. Variante: centro desde la esquina para cabezazo al segundo palo.",
      duration: "14 min",
      volume: "4 series · 5 centros por banda",
      coachFocus: "El delantero debe salir del marcaje con un movimiento de escolta (alejarse y luego entrar al primer palo) para sorprender al central. El cabezazo debe ir hacia abajo para que bote antes del portero."
    },
    "Fuerza de Choque": {
      taskName: "Duelos Físicos de Protección y Descarga",
      category: "physical",
      methodology: "El central presiona físicamente al delantero desde atrás. El delantero debe proteger el balón 5 segundos con el cuerpo (sin girarse) y luego realizar la descarga al apoyo. Se aumenta la presión del central progresivamente.",
      duration: "12 min",
      volume: "4 series · 5 disputas de 5 seg",
      coachFocus: "Los glúteos y la cadera son el escudo principal. El brazo extendido (sin empujar) crea la barrera. Bajar el centro de gravedad arqueando levemente las rodillas. La base amplia (pies separados) da más estabilidad."
    },
    "Potencia Corta": {
      taskName: "Sprints de 3 a 5 Metros para Cazar Rebotes",
      category: "physical",
      methodology: "El portero lanza el balón contra el poste (simulando un rebote). El delantero, desde 5m, debe reaccionar al rebote y llegar antes que el central al balón suelto. Variante: rebote de tiro al palo.",
      duration: "10 min",
      volume: "4 series · 5 rebotes",
      coachFocus: "El primer paso es el más importante: debe ser hacia el balón, no hacia la portería. El delantero debe leer la trayectoria del rebote antes de que el balón llegue al palo. Primer toque de remate directo."
    },
    "Salto Vertical": {
      taskName: "Pliometría de Elevación y Sincronía de Despegue",
      category: "physical",
      methodology: "Saltos verticales desde posición de semiflexión. Después, saltos en movimiento (1 paso, despegue, remate de cabeza en el punto más alto). Contra el muñeco de entrenamiento para simular el desafío aéreo.",
      duration: "12 min",
      volume: "4 series · 5 saltos",
      coachFocus: "El despegue en el momento correcto es más importante que la altura. El delantero debe anticipar el salto (ir primero) para ganar la posición aérea. Los brazos impulsan el salto: subirlos rápido y con fuerza."
    },
    "Posicion": {
      taskName: "Fijación de Centrales y Ocupación del Área",
      category: "tactical",
      methodology: "El delantero trabaja SIN balón. Su objetivo es mantener la separación de los dos centrales: si los centrales se juntan, el delantero se coloca entre ellos. Si el central sube, el delantero baja para hacer espacio. Ejercicio de movimiento sin balón.",
      duration: "12 min",
      volume: "3 bloques de 4 min",
      coachFocus: "Los centrales deben sentir siempre al delantero entre ellos. El movimiento del delantero debe ser constante para evitar que los centrales se organicen. Penalizar la inmovilidad: el delantero quieto no fija a nadie."
    },
    "Posesion": {
      taskName: "Desmarques de Apoyo para Salida en Largo",
      category: "tactical",
      methodology: "Cuando el equipo propio tiene el balón bajo presión, el delantero realiza el desmarque de apoyo hacia el balón para recibir de espaldas y dar salida. El ejercicio evalúa si el delantero se ofrece en el momento oportuno.",
      duration: "12 min",
      volume: "3 bloques de 4 min",
      coachFocus: "El desmarque de apoyo debe hacerse ANTES de que el central esté en apuros, no cuando ya está presionado. El delantero debe anticipar el momento de presión y bajar antes. La descarga debe ser de primera."
    },
    "Percepcion": {
      taskName: "Sincronización del Desmarque con el Pasador",
      category: "tactical",
      methodology: "El mediocentro tiene el balón y el delantero debe sincronizar su desmarque de ruptura con el momento exacto en que el mediocentro va a dar el pase. Se trabaja en estático primero y luego en dinámica.",
      duration: "10 min",
      volume: "3 series · 6 sincronizaciones",
      coachFocus: "El desmarque prematuro avisa al defensor. El tardío pierde el timing del pase. El delantero debe leer el hombro del pasador: cuando el pasador orienta el hombro al espacio, el delantero arranca."
    },
    "Presion": {
      taskName: "Pressing Orientado al Inicio de la Jugada",
      category: "tactical",
      methodology: "El delantero es el primer defensor. Cuando el portero rival tiene el balón, el delantero presiona orientándole hacia una banda (la trampa). El equipo espera en bloque alto listo para la segunda acción tras la presión.",
      duration: "15 min",
      volume: "3 bloques de 5 min",
      coachFocus: "El delantero no debe ir a robar el balón: debe orientar. Abre un carril (el que quiere que tome el rival) y cierra el otro. El equipo no presiona hasta que el portero rival haya tomado la dirección que el delantero ha forzado."
    }
  }

};
