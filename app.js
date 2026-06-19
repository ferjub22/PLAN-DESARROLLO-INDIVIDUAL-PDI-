/* ==========================================================================
   LÓGICA DEL MOTOR DE REGLAS Y GESTIÓN DE JUGADORES (PDI)
   ========================================================================== */

// Base de datos de ejercicios por defecto indexada por Posición, Día de Microciclo y Carga
const DRILL_LIBRARY = {
  "Portero": {
    "MD_plus_1": {
      "physical": {
        "name": "Liberación Miofascial y Movilidad Articular Activa",
        "desc": "Sesión de rodillo de espuma (foam roller) en tren inferior, seguida de estiramientos dinámicos y movilidad de hombros/cadera.",
        "duration": "15 min",
        "intensity": "Baja"
      },
      "tech": {
        "name": "Juego de Pies Técnico Sin Oposición",
        "desc": "Pases suaves rasos con ambos perfiles, control orientado y devoluciones a media altura para recuperar sensaciones.",
        "coachFocus": "Concentración en la amortiguación del balón y perfil de recepción sin tensión física.",
        "duration": "10 min",
        "reps": "2 series de 15 pases con cada pie"
      }
    },
    "MD_minus_4": {
      "physical": {
        "name": "Potencia de Desplazamiento y Saltos (Fuerza Explosiva)",
        "desc": "Trabajo pliométrico en vallas bajas con caídas estables. Desplazamientos laterales rápidos acabados en salto vertical.",
        "duration": "12 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Duelos Aéreos y Blocaje en Tensión",
        "desc": "Salidas aéreas con oposición simulada de sacos de peso. Recepción en el punto más alto con blocaje firme.",
        "coachFocus": "Exigir rodilla arriba para protegerse en el salto y grito de '¡MÍA!' para comunicación.",
        "duration": "15 min",
        "reps": "4 series de 6 repeticiones"
      }
    },
    "MD_minus_3": {
      "physical": {
        "name": "Resistencia Específica del Portero",
        "desc": "Circuito integrado de desplazamientos en portería, caídas laterales consecutivas y recuperación rápida de la posición de pie.",
        "duration": "18 min",
        "intensity": "Media-Alta"
      },
      "tech": {
        "name": "Lanzamientos de Distancia y Transición Rápida",
        "desc": "Saques de mano de larga distancia y saques de volea rasa hacia zonas delimitadas. Foco en la precisión del pase directo.",
        "coachFocus": "Trayectoria del balón rápida y tensa para iniciar el contraataque antes de que el rival se repliegue.",
        "duration": "15 min",
        "reps": "12 envíos de volea y 12 con mano"
      }
    },
    "MD_minus_2": {
      "physical": {
        "name": "Velocidad Gestual y Reflejos",
        "desc": "Desplazamiento ultrarrápido entre conos de colores al estímulo auditivo del entrenador. Coordinación ocular.",
        "duration": "10 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Paradas de Reacción y Segunda Acción",
        "desc": "Tiros cortos desde el borde del área con rebotes y desvíos imprevistos. Parar la primera pelota y reaccionar al rechace de inmediato.",
        "coachFocus": "Foco en incorporarse rápidamente tras la caída usando la inercia del cuerpo y la fuerza del core.",
        "duration": "12 min",
        "reps": "3 series de 6 repeticiones dobles"
      }
    },
    "MD_minus_1": {
      "physical": {
        "name": "Activación Neuro-Muscular Corta",
        "desc": "Pasos rápidos en escalera de coordinación seguidos de arranques cortos de 3 metros. Sin fatiga acumulada.",
        "duration": "8 min",
        "intensity": "Baja-Media"
      },
      "tech": {
        "name": "Colocación y Blocaje de Centros Laterales",
        "desc": "Centros colgados desde los laterales a media intensidad. Portero trabaja posicionamiento respecto al balón y blocaje seguro.",
        "coachFocus": "Asegurar el posicionamiento en bisectriz de ángulo y no cometer fallos de coordinación de manos.",
        "duration": "10 min",
        "reps": "12 balones blocados"
      }
    }
  },
  "Central": {
    "MD_plus_1": {
      "physical": {
        "name": "Regeneración de Isquiotibiales y Espalda",
        "desc": "Trote muy suave continuo. Trabajo de estiramiento asistido de cadena posterior y descompresión de columna en barra.",
        "duration": "15 min",
        "intensity": "Baja"
      },
      "tech": {
        "name": "Pase de Seguridad y Perfilado Dinámico",
        "desc": "Pases cortos recíprocos a ras de suelo a 10 metros. Foco en la recepción con pierna lejana y devolución rápida.",
        "coachFocus": "Controlar siempre con la pierna orientada al espacio libre para no perder visión periférica.",
        "duration": "10 min",
        "reps": "3 series de 20 pases"
      }
    },
    "MD_minus_4": {
      "physical": {
        "name": "Fuerza en Duelo e Impacto (Carga Neural)",
        "desc": "Duelos de fuerza en espacio corto: proteger balón corporalmente, empujes y desequilibrios para salida en velocidad de 5 metros.",
        "duration": "15 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Anticipación, Entrada y Despeje de Cabeza",
        "desc": "Balones aéreos frontales servidos por el entrenador. El central debe avanzar, ganarle la posición al delantero ficticio y despejar de cabeza buscando distancia.",
        "coachFocus": "Atacar la pelota en el aire, no esperar a que caiga, y despejar hacia las bandas.",
        "duration": "12 min",
        "reps": "15 despejes aéreos"
      }
    },
    "MD_minus_3": {
      "physical": {
        "name": "Resistencia de Basculación y Coberturas",
        "desc": "Ejercicios repetidos de desplazamientos laterales y diagonales simulando basculación defensiva. Distancias medias con recuperación incompleta.",
        "duration": "20 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Salida de Balón Orientada y Cambio de Orientación",
        "desc": "Conducir para fijar a un atacante simulado y golpear en diagonal buscando al extremo opuesto. Foco en la precisión del pase largo tenso.",
        "coachFocus": "Orientar los hombros hacia la dirección del pase y golpear el balón por debajo con la zona interior-empeine.",
        "duration": "15 min",
        "reps": "20 cambios de juego"
      }
    },
    "MD_minus_2": {
      "physical": {
        "name": "Velocidad de Reacción en Giro y Carrera",
        "desc": "Central posicionado de espaldas. Al silbato, se gira 180° y realiza un sprint de 15 metros simulando una cobertura a la espalda de la línea.",
        "duration": "10 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Intercepción Rápida y Salida Presionada",
        "desc": "Cerrar líneas de pase interiores. Interceptar un balón rápido raso y dar un pase de seguridad de primera intención al mediocentro libre.",
        "coachFocus": "Rapidez de pies para meter la puntera e interceptar el balón con tensión.",
        "duration": "10 min",
        "reps": "4 series de 5 intercepciones"
      }
    },
    "MD_minus_1": {
      "physical": {
        "name": "Activación en Coordinación y Pliometría Baja",
        "desc": "Trabajo de apoyos rápidos en aros, saltos coordinativos y salidas explosivas a cortar una trayectoria corta.",
        "duration": "8 min",
        "intensity": "Baja-Media"
      },
      "tech": {
        "name": "Basculación de Línea y Balón Parado",
        "desc": "Simulación de faltas laterales y córners defensivos. Coordinar el momento de dar el paso adelante para tirar el fuera de juego o la marca individual.",
        "coachFocus": "Mantener siempre de vista al rival directo y al balón, nunca perder la marca en estático.",
        "duration": "12 min",
        "reps": "8 acciones defensivas"
      }
    }
  },
  "Lateral": {
    "MD_plus_1": {
      "physical": {
        "name": "Descarga de Tren Inferior e Hidratación Articular",
        "desc": "Estiramiento de flexores de cadera (psoas) y cuádriceps muy cargados por las aceleraciones repetidas del partido. Foam roller.",
        "duration": "15 min",
        "intensity": "Baja"
      },
      "tech": {
        "name": "Asociación y Apoyo en Salida Corta",
        "desc": "Paredes repetidas a baja intensidad con el interior o pivote. Control, pase, desmarque suave y devolución.",
        "coachFocus": "Hacer el pase al pie alejado del compañero para facilitarle el control orientado rápido.",
        "duration": "10 min",
        "reps": "30 repeticiones"
      }
    },
    "MD_minus_4": {
      "physical": {
        "name": "Fuerza en Aceleración y Cambios de Dirección",
        "desc": "Arrastres leves o cuestas muy cortas. Aceleraciones de 0 a 10 metros con frenada brusca y cambio de sentido de 90 grados.",
        "duration": "15 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Duelo 1v1 Defensivo contra Extremo",
        "desc": "El lateral defiende a un extremo que intenta desbordar por banda. Foco en temporizar, mantener la distancia y robar sin hacer falta.",
        "coachFocus": "Bajar el centro de gravedad, perfilarse forzando al rival a ir hacia su pierna mala u orientarlo a la banda.",
        "duration": "15 min",
        "reps": "8 duelos 1v1 intensos"
      }
    },
    "MD_minus_3": {
      "physical": {
        "name": "Resistencia de Ida y Vuelta (Box-to-Box)",
        "desc": "Carrera fraccionada alternando intensidades. Ida en velocidad submáxima incorporándose al ataque, repliegue táctico al 60% sin detenerse.",
        "duration": "20 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Doblaje, Control en Carrera y Centro Tenso",
        "desc": "Recibir un pase al espacio doblando al extremo por fuera. Controlar el balón en carrera rápida y centrar antes de llegar a la línea de fondo.",
        "coachFocus": "Centrar buscando la zona libre entre los defensas y el portero (zona de incertidumbre).",
        "duration": "15 min",
        "reps": "15 centros con rosca/tensión"
      }
    },
    "MD_minus_2": {
      "physical": {
        "name": "Velocidad de Reacción en Repliegue Corto",
        "desc": "Salida explosiva desde el campo rival al perder el balón, sprintando hacia atrás 15 metros, realizando un re-perfilamiento rápido.",
        "duration": "10 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Anticipación a Balón Cortado y Transición",
        "desc": "Corte defensivo rápido de un pase del oponente. Tras la recuperación, dar pase vertical al interior para iniciar el contraataque.",
        "coachFocus": "Velocidad mental para pasar de fase defensiva a ofensiva en menos de 1 segundo.",
        "duration": "10 min",
        "reps": "10 recuperaciones con pase"
      }
    },
    "MD_minus_1": {
      "physical": {
        "name": "Activación y Frecuencia de Apoyos",
        "desc": "Coordinación en escalera y vallas de activación. Sprints de 5 metros para buscar la reactividad máxima de fibras rápidas.",
        "duration": "8 min",
        "intensity": "Baja-Media"
      },
      "tech": {
        "name": "Ajuste de Lanzamientos de Banda y Centros",
        "desc": "Práctica de saques de banda tácticos profundos. Ejercicios suaves de centros laterales con oposición pasiva.",
        "coachFocus": "Ejecutar saques de banda buscando la ventaja física del receptor. Sin desgaste excesivo.",
        "duration": "10 min",
        "reps": "8 saques y 8 centros"
      }
    }
  },
  "Mediocentro": {
    "MD_plus_1": {
      "physical": {
        "name": "Liberación Articular y Movilidad de Cadera",
        "desc": "Trabajo de estiramientos de aductores, glúteos e iliopsoas. Movilidad pélvica tridimensional en colchoneta.",
        "duration": "15 min",
        "intensity": "Baja"
      },
      "tech": {
        "name": "Control Orientado y Pase Dinámico a un Toque",
        "desc": "Rondo regenerativo clásico o pases cruzados a baja intensidad. Énfasis en el escaneo visual previo antes de recibir.",
        "coachFocus": "Mirar por encima del hombro antes de controlar (hacer escaneo previo de la zona).",
        "duration": "10 min",
        "reps": "50 pases suaves"
      }
    },
    "MD_minus_4": {
      "physical": {
        "name": "Fuerza en Espacio Reducido y Giros (Core)",
        "desc": "Trabajo de estabilidad e impacto con balón medicinal. Giros rápidos con resistencia en polea para fortalecer la rotación abdominal.",
        "duration": "12 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Protección de Balón y Salida de Presión",
        "desc": "Recibir de espaldas bajo una presión intensa de un defensor. Utilizar el cuerpo para cubrir el esférico, girar y habilitar al compañero libre.",
        "coachFocus": "Mantener el brazo estirado para sentir al oponente y usar la cadera baja como pivote.",
        "duration": "15 min",
        "reps": "8 situaciones de espaldas"
      }
    },
    "MD_minus_3": {
      "physical": {
        "name": "Resistencia de Transición y Presión Tras Pérdida",
        "desc": "Fraccionados de carrera combinados con aceleraciones cortas. Ejercicios de presión intensa tras pérdida en distancias de 10x10 metros repetidos.",
        "duration": "20 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Juego de Posición y Pase Filtrado al Espacio",
        "desc": "Recibir entre líneas, girar el cuerpo y buscar el pase filtrado raso entre siluetas defensoras hacia el desmarque del delantero.",
        "coachFocus": "Asegurar la fuerza justa del pase raso para romper líneas defensivas rivales sin que llegue al portero.",
        "duration": "15 min",
        "reps": "20 pases filtrados"
      }
    },
    "MD_minus_2": {
      "physical": {
        "name": "Velocidad de Reacción Mental y Toma de Decisiones",
        "desc": "Circuito cognitivo rápido de luces/colores. El jugador recibe una señal luminosa y corre hacia el cono correspondiente en el menor tiempo.",
        "duration": "10 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Pase a Un Toque y Cambios de Dirección Rápidos",
        "desc": "Devoluciones rápidas de primera en paredes con apoyos laterales. Cambiar el sentido de la pelota al primer toque.",
        "coachFocus": "Rigidez en el tobillo para golpear firme, utilizando el empeine interior con precisión.",
        "duration": "12 min",
        "reps": "3 series de 15 pases rápidos"
      }
    },
    "MD_minus_1": {
      "physical": {
        "name": "Activación Reactiva Ligera",
        "desc": "Ejercicios rápidos de juego de pies (fast feet) seguidos de arranques cortos de 2-3 metros para activar el sistema neuromuscular.",
        "duration": "8 min",
        "intensity": "Baja-Media"
      },
      "tech": {
        "name": "Golpeo de Balón Parado e Indirecto",
        "desc": "Práctica de faltas indirectas, saques de esquina tácticos y golpeo de balones sueltos en frontal del área.",
        "coachFocus": "Focalizar en la rosca y la altura del centro en balón parado. Evitar el sobreesfuerzo de disparos con fuerza.",
        "duration": "10 min",
        "reps": "12 golpeos ensayados"
      }
    }
  },
  "Extremo": {
    "MD_plus_1": {
      "physical": {
        "name": "Estiramiento Dinámico de Isquiotibiales",
        "desc": "Movilidad activa del bíceps femoral y gemelos mediante estiramientos balísticos controlados. Foam roller para liberar tensión de fascia.",
        "duration": "15 min",
        "intensity": "Baja"
      },
      "tech": {
        "name": "Técnica de Conducción Suave y Paredes",
        "desc": "Conducción en zig-zag lento a través de conos usando el exterior del pie, seguida de pases y devoluciones cortas.",
        "coachFocus": "Sensibilidad en el tacto con el balón, manteniéndolo siempre muy cerca de la bota.",
        "duration": "10 min",
        "reps": "4 vueltas al circuito"
      }
    },
    "MD_minus_4": {
      "physical": {
        "name": "Fuerza Reactiva y Pliometría Horizontal",
        "desc": "Saltos horizontales explosivos con un pie. Salidas de pie en velocidad inmediata de 8 metros tras un salto lateral.",
        "duration": "12 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Duelo 1v1 Ofensivo y Finalización Rápida",
        "desc": "El extremo recibe en banda, encara al defensor lateral en 1v1 dinámico, desborda por fuera o recorta por dentro para disparar de rosca.",
        "coachFocus": "Utilizar fintas corporales rápidas y cambiar el ritmo drásticamente tras el primer regate.",
        "duration": "15 min",
        "reps": "10 intentos de 1v1"
      }
    },
    "MD_minus_3": {
      "physical": {
        "name": "Resistencia de Alta Intensidad (Intervalos)",
        "desc": "Repetición de carreras de 40 metros al 85% de capacidad con pausas de 45 segundos para simular los sprints repetidos por banda.",
        "duration": "20 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Desmarque de Ruptura y Centro al Área",
        "desc": "Desmarque en diagonal a la espalda del lateral defensor simulado, recibir un pase largo en profundidad y centrar de primeras en carrera.",
        "coachFocus": "Mirar el posicionamiento del delantero antes de golpear el balón. Centrar con rosca exterior.",
        "duration": "15 min",
        "reps": "12 centros en carrera"
      }
    },
    "MD_minus_2": {
      "physical": {
        "name": "Sprints de Velocidad Máxima en Banda",
        "desc": "Carreras de velocidad pura a 20 metros sin oposición táctica. Recuperación completa de 1.5 minutos entre repeticiones.",
        "duration": "10 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Regate al Espacio y Centro en Tensión",
        "desc": "Amago de recepción corta y desmarque largo inmediato. Control del balón lanzado y centro tenso al segundo palo.",
        "coachFocus": "Gesto técnico rápido para el control orientado que elimine el primer defensor ficticio.",
        "duration": "10 min",
        "reps": "8 repeticiones"
      }
    },
    "MD_minus_1": {
      "physical": {
        "name": "Activación de Fibras Rápidas en Apoyos Cortos",
        "desc": "Skipping rápido y saltos reactivos cortos seguidos de sprints explosivos sin fatiga de 3-4 metros.",
        "duration": "8 min",
        "intensity": "Baja-Media"
      },
      "tech": {
        "name": "Finalización al Primer Toque e Imprevistos",
        "desc": "Recibir centros desde la banda opuesta y rematar a portería de primeras, alternando disparos rasos y voleas.",
        "coachFocus": "Mantener el cuerpo inclinado hacia adelante para evitar que el balón suba demasiado.",
        "duration": "10 min",
        "reps": "15 disparos rápidos"
      }
    }
  },
  "Delantero": {
    "MD_plus_1": {
      "physical": {
        "name": "Regeneración General de Flexores de Cadera",
        "desc": "Trote regenerativo descalzo en césped natural. Ejercicios ligeros de estiramiento del tren inferior y rodillo de espuma.",
        "duration": "15 min",
        "intensity": "Baja"
      },
      "tech": {
        "name": "Golpeo Técnico Suave y Colocación",
        "desc": "Disparos controlados a portería vacía a 12 metros a baja intensidad para refinar el contacto de la pelota con el empeine interior.",
        "coachFocus": "Ejecutar un golpeo limpio, fijándose en la estabilidad del pie de apoyo.",
        "duration": "10 min",
        "reps": "15 golpeos suaves"
      }
    },
    "MD_minus_4": {
      "physical": {
        "name": "Fuerza en Choque e Impulsos de Salto",
        "desc": "Saltos verticales con rodillas al pecho. Duelos de resistencia física estática contra un compañero antes de arrancar.",
        "duration": "12 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Fijación de Centrales y Tiro de Giro Rápido",
        "desc": "Recibir el balón de espaldas en el punto de penalti, resistir el empuje del defensor, girar hacia cualquiera de los perfiles y chutar de inmediato.",
        "coachFocus": "Rapidez en el giro de cadera y armado rápido del tiro sin dar tiempo de reacción al arquero.",
        "duration": "15 min",
        "reps": "12 intentos a portería"
      }
    },
    "MD_minus_3": {
      "physical": {
        "name": "Resistencia de Desmarque y Presión Alta",
        "desc": "Sprints intermitentes de presión en bloque alto. Simular la carrera de asfixia al central rival de forma repetida con descansos activos.",
        "duration": "20 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Desmarque al Primer Palo y Remate de Centros",
        "desc": "El delantero coordina la carrera con el extremo. Desmarque en diagonal rápido hacia el primer palo y remate al primer toque.",
        "coachFocus": "Ganar la posición del defensa por delante de él. Orientar el cuerpo hacia el poste contrario.",
        "duration": "15 min",
        "reps": "15 remates de centros"
      }
    },
    "MD_minus_2": {
      "physical": {
        "name": "Velocidad de Reacción Corta en Área",
        "desc": "Sprints cortos de 3-5 metros en zig-zag rápido saliendo de estático. Trabajar los primeros apoyos explosivos.",
        "duration": "10 min",
        "intensity": "Alta"
      },
      "tech": {
        "name": "Rebote de Primera y Remates de Instinto",
        "desc": "El entrenador sirve balones al azar por el suelo o a media altura en el área. El delantero debe resolver al primer toque instintivamente.",
        "coachFocus": "No dudar en la toma de decisión. Resolver rápido con cualquier recurso válido de remate.",
        "duration": "10 min",
        "reps": "15 remates espontáneos"
      }
    },
    "MD_minus_1": {
      "physical": {
        "name": "Activación Neuromuscular de Tiro",
        "desc": "Saltillos cortos reactivos y salida explosiva a un toque de balón libre en frontal del área.",
        "duration": "8 min",
        "intensity": "Baja-Media"
      },
      "tech": {
        "name": "Especialista en Penaltis y Faltas de Borde de Área",
        "desc": "Práctica de disparos de penalti y ejecución fina de tiros libres directos por encima de barrera artificial.",
        "coachFocus": "Mantener la respiración controlada y enfocar la vista en el objetivo. Sin desgastar la musculatura del muslo.",
        "duration": "10 min",
        "reps": "6 penaltis y 8 faltas"
      }
    }
  }
};

// Biblioteca de ejercicios preventivos especiales cuando la carga acumulada es alta (4 o 5)
const PREVENTIVE_DRILLS = {
  "HighLoad": {
    "physical": {
      "name": "Prevención Específica y Descarga Muscular Completa",
      "desc": "Trabajo prioritario en camilla y colchoneta. Liberación miofascial profunda con foam roller, estiramientos pasivos prolongados e inmersión en agua fría si está disponible.",
      "duration": "20 min",
      "intensity": "Muy Baja"
    },
    "tech": {
      "name": "Visualización Táctica Dinámica y Posicionamiento Cognitivo",
      "desc": "Trabajo sin balón. El jugador recorre las zonas del campo caminando, reconociendo el posicionamiento táctico defensivo y ofensivo solicitado por el entrenador frente a siluetas fijas. Foco en la concentración.",
      "coachFocus": "Prestar atención a los perfiles del cuerpo ante la trayectoria de pases virtuales. Estimular la mente del jugador sin fatiga física.",
      "duration": "15 min",
      "reps": "1 sesión táctica guiada"
    }
  }
};

// TASKS_BY_CRITERION is loaded from data/ejercicios.js

// Iconos de categoría para mostrar en las etiquetas
const CAT_ICONS = {
  physical: "🏃",
  technical: "⚽",
  tactical: "🧠"
};

// Biblioteca por defecto de aspectos individuales (Virtudes y Defectos)
const DEFAULT_ASPECTS = {
  "enhance": [
    "Dribbling (1v1)",
    "Velocidad pura",
    "Remate de cabeza",
    "Disparo de media distancia",
    "Visión de juego",
    "Pase en profundidad",
    "Marcaje férreo",
    "Juego aéreo defensivo",
    "Salida de balón",
    "Agilidad bajo palos (Portero)",
    "Juego de pies (Portero)"
  ],
  "improve": [
    "Uso de pierna no dominante",
    "Toma de decisiones rápida",
    "Posicionamiento táctico",
    "Repliegue tras pérdida",
    "Concentración durante 90'",
    "Perfilado corporal defensivo",
    "Fuerza en duelos físicos",
    "Velocidad de reacción",
    "Salidas a centros (Portero)",
    "Comunicación y liderazgo",
    "Pérdidas de balón en salida"
  ]
};

// Contexto metodológico explicativo según el día del microciclo
const MICROCICLE_DETAILS = {
  "MD_plus_1": {
    "name": "MD+1 - Recuperación / Regenerativo",
    "intensity": "Baja",
    "focus": "RECUPERACIÓN Y REGENERACIÓN",
    "context": "Día posterior a la competición. El foco prioritario es eliminar el lactato acumulado, relajar el sistema nervioso central y realizar prevención activa. No se busca desarrollo táctico complejo ni estimulación física intensa. Se analizan de forma analítica errores rápidos del partido."
  },
  "MD_minus_4": {
    "name": "MD-4 - Tensión / Fuerza Táctica",
    "intensity": "Alta",
    "focus": "TENSIÓN (FUERZA)",
    "context": "Día de mayor exigencia de fuerza excéntrica. Se entrena en espacios muy reducidos (duelos, 2v2, 3v3) con altas aceleraciones, deceleraciones e impactos. El objetivo es potenciar la fuerza específica y la agresividad defensiva/ofensiva individual."
  },
  "MD_minus_3": {
    "name": "MD-3 - Duración / Resistencia Táctica",
    "intensity": "Alta",
    "focus": "DURACIÓN (RESISTENCIA)",
    "context": "Día de mayor volumen físico y táctico de la semana. Trabajo en espacios muy amplios (juegos de posición, partidos condicionados de área a área). El objetivo es la resistencia táctica y el desarrollo de transiciones coordinadas de todo el equipo."
  },
  "MD_minus_2": {
    "name": "MD-2 - Velocidad / Reacción Táctica",
    "intensity": "Alta (Volumen Bajo)",
    "focus": "VELOCIDAD / REACCIÓN",
    "context": "Foco en la velocidad de ejecución y reacción. Entrenamientos dinámicos cortos, pocas repeticiones con recuperación completa. Se incide en la toma de decisiones ultra rápida y en los retoques tácticos del rival del fin de semana."
  },
  "MD_minus_1": {
    "name": "MD-1 - Activación",
    "intensity": "Baja-Media",
    "focus": "ACTIVACIÓN Y BALÓN PARADO",
    "context": "Puesta a punto final para el partido. Ejercicios explosivos pero de muy baja duración para activar la chispa neuromuscular. Repaso estratégico de jugadas a balón parado (córners, faltas, saques de banda) sin fatigar al organismo."
  },
  "MD": {
    "name": "MD - Día del Partido",
    "intensity": "MÁXIMA",
    "focus": "COMPETICIÓN",
    "context": "Día de partido oficial. Foco total en el rendimiento colectivo. El PDI individualizado para hoy consiste puramente en pautas de activación previa mental, calentamiento específico y nutrición competitiva."
  }
};

// GAME_MODEL_PROFILES and POSITION_EVALUATION_CRITERIA are loaded from data/posiciones.js

// Listado inicial de jugadores por defecto (Inter Lleida Mangraners CF)
const INITIAL_PLAYERS = [
  {
    id: "p1",
    name: "Joan Segarra",
    position: "Central",
    number: "4",
    physicalLoad: 2,
    enhance: ["Entrada e Intercepcion", "Juego Aereo Defensivo"],
    improve: ["Salida de Balon", "Posesion"],
    evaluations: {
      "Salida de Balon": 2,
      "Entrada e Intercepcion": 5,
      "Juego Aereo Defensivo": 4,
      "Fuerza en Duelos": 3,
      "Velocidad de Desplazamiento": 3,
      "Resistencia a la Fuerza": 3,
      "Posicion": 3,
      "Posesion": 2,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p2",
    name: "Marc Solé",
    position: "Mediocentro",
    number: "8",
    physicalLoad: 3,
    enhance: ["Control y Pase", "Percepcion"],
    improve: ["Presion", "Reaccion Cognitiva"],
    evaluations: {
      "Control y Pase": 5,
      "Giro y Regate Corto": 3,
      "Tackle e Intercepcion": 3,
      "Resistencia Aerobica": 3,
      "Fuerza en Core": 3,
      "Reaccion Cognitiva": 2,
      "Posicion": 3,
      "Posesion": 3,
      "Percepcion": 4,
      "Presion": 2
    }
  },
  {
    id: "p3",
    name: "Albert Vidal",
    position: "Extremo",
    number: "11",
    physicalLoad: 4,
    enhance: ["Velocidad Sostenida", "Dribbling y 1v1"],
    improve: ["Percepcion", "Centro en Carrera"],
    evaluations: {
      "Dribbling y 1v1": 5,
      "Golpeo y Definicion": 3,
      "Centro en Carrera": 2,
      "Velocidad de Aceleracion": 3,
      "Velocidad Sostenida": 4,
      "Agilidad de Apoyos": 3,
      "Posicion": 3,
      "Posesion": 3,
      "Percepcion": 2,
      "Presion": 3
    }
  },
  {
    id: "p4",
    name: "Pol Guiu",
    position: "Delantero",
    number: "9",
    physicalLoad: 2,
    enhance: ["Finalizacion", "Juego Aereo Ofensivo"],
    improve: ["Posicion", "Posesion"],
    evaluations: {
      "Finalizacion": 5,
      "Juego de Espaldas": 3,
      "Juego Aereo Ofensivo": 4,
      "Fuerza de Choque": 3,
      "Potencia Corta": 3,
      "Salto Vertical": 3,
      "Posicion": 2,
      "Posesion": 2,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p5",
    name: "Carles Miquel",
    position: "Portero",
    number: "1",
    physicalLoad: 2,
    enhance: ["Blocaje y Desvios", "Juego Aereo"],
    improve: ["Juego de Pies", "Fuerza Explosiva"],
    evaluations: {
      "Juego de Pies": 2,
      "Blocaje y Desvios": 5,
      "Juego Aereo": 4,
      "Velocidad de Reaccion": 3,
      "Agilidad y Coordinacion": 3,
      "Fuerza Explosiva": 2,
      "Posicion": 3,
      "Posesion": 3,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p6",
    name: "Andreu Ribas",
    position: "Portero",
    number: "13",
    physicalLoad: 3,
    enhance: ["Velocidad de Reaccion", "Juego de Pies"],
    improve: ["Juego Aereo", "Agilidad y Coordinacion"],
    evaluations: {
      "Juego de Pies": 4,
      "Blocaje y Desvios": 3,
      "Juego Aereo": 2,
      "Velocidad de Reaccion": 5,
      "Agilidad y Coordinacion": 2,
      "Fuerza Explosiva": 3,
      "Posicion": 3,
      "Posesion": 3,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p7",
    name: "Jordi Farré",
    position: "Lateral",
    number: "3",
    physicalLoad: 4,
    enhance: ["Resistencia Intermitente", "Conduccion y Centro"],
    improve: ["Defensa de Duelos", "Presion"],
    evaluations: {
      "Conduccion y Centro": 4,
      "Asociacion": 3,
      "Defensa de Duelos": 2,
      "Resistencia Intermitente": 5,
      "Aceleracion y Freno": 3,
      "Velocidad de Reaccion": 3,
      "Posicion": 3,
      "Posesion": 3,
      "Percepcion": 3,
      "Presion": 2
    }
  },
  {
    id: "p8",
    name: "Sergi Gómez",
    position: "Lateral",
    number: "2",
    physicalLoad: 3,
    enhance: ["Asociacion", "Defensa de Duelos"],
    improve: ["Resistencia Intermitente", "Conduccion y Centro"],
    evaluations: {
      "Conduccion y Centro": 2,
      "Asociacion": 4,
      "Defensa de Duelos": 4,
      "Resistencia Intermitente": 2,
      "Aceleracion y Freno": 3,
      "Velocidad de Reaccion": 3,
      "Posicion": 3,
      "Posesion": 3,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p9",
    name: "Miquel Brunet",
    position: "Lateral",
    number: "18",
    physicalLoad: 3,
    enhance: ["Aceleracion y Freno", "Posesion"],
    improve: ["Velocidad de Reaccion", "Defensa de Duelos"],
    evaluations: {
      "Conduccion y Centro": 3,
      "Asociacion": 3,
      "Defensa de Duelos": 2,
      "Resistencia Intermitente": 3,
      "Aceleracion y Freno": 5,
      "Velocidad de Reaccion": 2,
      "Posicion": 3,
      "Posesion": 4,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p10",
    name: "Gerard Rovira",
    position: "Central",
    number: "5",
    physicalLoad: 2,
    enhance: ["Salida de Balon", "Posesion"],
    improve: ["Velocidad de Desplazamiento", "Entrada e Intercepcion"],
    evaluations: {
      "Salida de Balon": 5,
      "Entrada e Intercepcion": 2,
      "Juego Aereo Defensivo": 3,
      "Fuerza en Duelos": 3,
      "Velocidad de Desplazamiento": 2,
      "Resistencia a la Fuerza": 3,
      "Posicion": 3,
      "Posesion": 4,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p11",
    name: "Oriol Mas",
    position: "Central",
    number: "12",
    physicalLoad: 3,
    enhance: ["Fuerza en Duelos", "Resistencia a la Fuerza"],
    improve: ["Salida de Balon", "Posicion"],
    evaluations: {
      "Salida de Balon": 2,
      "Entrada e Intercepcion": 3,
      "Juego Aereo Defensivo": 3,
      "Fuerza en Duelos": 5,
      "Velocidad de Desplazamiento": 3,
      "Resistencia a la Fuerza": 4,
      "Posicion": 2,
      "Posesion": 3,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p12",
    name: "Arnau Pujol",
    position: "Central",
    number: "15",
    physicalLoad: 4,
    enhance: ["Entrada e Intercepcion", "Velocidad de Desplazamiento"],
    improve: ["Juego Aereo Defensivo", "Resistencia a la Fuerza"],
    evaluations: {
      "Salida de Balon": 3,
      "Entrada e Intercepcion": 4,
      "Juego Aereo Defensivo": 2,
      "Fuerza en Duelos": 3,
      "Velocidad de Desplazamiento": 5,
      "Resistencia a la Fuerza": 2,
      "Posicion": 3,
      "Posesion": 3,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p13",
    name: "Xavi Prats",
    position: "Mediocentro",
    number: "6",
    physicalLoad: 2,
    enhance: ["Control y Pase", "Posesion"],
    improve: ["Tackle e Intercepcion", "Fuerza en Core"],
    evaluations: {
      "Control y Pase": 5,
      "Giro y Regate Corto": 3,
      "Tackle e Intercepcion": 2,
      "Resistencia Aerobica": 3,
      "Fuerza en Core": 2,
      "Reaccion Cognitiva": 3,
      "Posicion": 3,
      "Posesion": 5,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p14",
    name: "Sergio Ruiz",
    position: "Mediocentro",
    number: "16",
    physicalLoad: 3,
    enhance: ["Posicion", "Tackle e Intercepcion"],
    improve: ["Resistencia Aerobica", "Giro y Regate Corto"],
    evaluations: {
      "Control y Pase": 3,
      "Giro y Regate Corto": 2,
      "Tackle e Intercepcion": 4,
      "Resistencia Aerobica": 2,
      "Fuerza en Core": 3,
      "Reaccion Cognitiva": 3,
      "Posicion": 5,
      "Posesion": 3,
      "Percepcion": 3,
      "Presion": 3
    }
  },
  {
    id: "p15",
    name: "Ferran Torres",
    position: "Extremo",
    number: "7",
    physicalLoad: 4,
    enhance: ["Velocidad de Aceleracion", "Golpeo y Definicion"],
    improve: ["Presion", "Asociacion"],
    evaluations: {
      "Dribbling y 1v1": 3,
      "Golpeo y Definicion": 4,
      "Centro en Carrera": 3,
      "Velocidad de Aceleracion": 5,
      "Velocidad Sostenida": 3,
      "Agilidad de Apoyos": 3,
      "Posicion": 3,
      "Posesion": 3,
      "Percepcion": 3,
      "Presion": 2
    }
  },
  {
    id: "p16",
    name: "Lluis Gil",
    position: "Delantero",
    number: "19",
    physicalLoad: 3,
    enhance: ["Juego de Espaldas", "Fuerza de Choque"],
    improve: ["Salto Vertical", "Juego Aereo Ofensivo"],
    evaluations: {
      "Finalizacion": 3,
      "Juego de Espaldas": 5,
      "Juego Aereo Ofensivo": 2,
      "Fuerza de Choque": 4,
      "Potencia Corta": 3,
      "Salto Vertical": 2,
      "Posicion": 3,
      "Posesion": 3,
      "Percepcion": 3,
      "Presion": 3
    }
  }
];


// ESTADO GLOBAL DE LA APLICACIÓN
let state = {
  players: [],
  selectedPlayerId: "",
  currentMicrocycleDay: "MD_minus_3", // MD-3 por defecto
  activeTab: "gamemodel", // Pestaña activa por defecto
  customAspects: {
    enhance: [],
    improve: []
  },
  activeManagingAspectType: "", // "enhance" o "improve"
  userTasksOverride: {}, // Almacena tareas personalizadas u editadas por el usuario por posición + aspecto
  editingTaskPosition: "", // Posición que se está editando en el modal de tareas
  editingTaskAspect: "", // Aspecto que se está editando en el modal de tareas
  activeGameModelPhase: 1 // Fase activa por defecto del Modelo de Juego (1 = Org. Ofensiva)
};

// ELEMENTOS DOM
const DOM = {
  microcycleContainer: document.getElementById("microcycleContainer"),
  microcycleSelector: document.getElementById("microcycleSelector"),
  playerDropdown: document.getElementById("playerDropdown"),
  btnAddPlayer: document.getElementById("btnAddPlayer"),
  btnWelcomeAddPlayer: document.getElementById("btnWelcomeAddPlayer"),
  welcomeCard: document.getElementById("welcomeCard"),
  pdiOutputContainer: document.getElementById("pdiOutputContainer"),
  
  // Contenedores y Pestañas
  tabPDI: document.getElementById("tabPDI"),
  tabProfile: document.getElementById("tabProfile"),
  tabSquad: document.getElementById("tabSquad"),
  dashboardGrid: document.getElementById("dashboardGrid"),
  sidebarPanel: document.getElementById("sidebarPanel"),
  pdiViewContainer: document.getElementById("pdiViewContainer"),
  profileViewContainer: document.getElementById("profileViewContainer"),
  squadViewContainer: document.getElementById("squadViewContainer"),
  
  // Elementos de la Ficha Resumen (Solo Lectura) en el Sidebar
  playerSummaryCard: document.getElementById("playerSummaryCard"),
  summaryPlayerName: document.getElementById("summaryPlayerName"),
  summaryPlayerPos: document.getElementById("summaryPlayerPos"),
  summaryPlayerNumber: document.getElementById("summaryPlayerNumber"),
  summaryLoadBadge: document.getElementById("summaryLoadBadge"),
  summaryEnhanceTags: document.getElementById("summaryEnhanceTags"),
  summaryImproveTags: document.getElementById("summaryImproveTags"),
  btnEditProfileShortcut: document.getElementById("btnEditProfileShortcut"),
  
  // Elementos del Editor Completo de Jugador
  editPlayerName: document.getElementById("editPlayerName"),
  editPlayerNumber: document.getElementById("editPlayerNumber"),
  editorPlayerTitleName: document.getElementById("editorPlayerTitleName"),
  editPosition: document.getElementById("editPosition"),
  rangePhysicalLoad: document.getElementById("rangePhysicalLoad"),
  valPhysicalLoad: document.getElementById("valPhysicalLoad"),
  enhanceTags: document.getElementById("enhanceTags"),
  improveTags: document.getElementById("improveTags"),
  btnGoToEvaluation: document.getElementById("btnGoToEvaluation"),
  btnDeletePlayer: document.getElementById("btnDeletePlayer"),
  
  // Elementos de la Plantilla de Jugadores
  squadDashboardContainer: document.getElementById("squadDashboardContainer"),
  squadCountText: document.getElementById("squadCountText"),
  squadGrid: document.getElementById("squadGrid"),
  btnSquadAddPlayer: document.getElementById("btnSquadAddPlayer"),
  
  // KPIs
  kpiTargetLoad: document.getElementById("kpiTargetLoad"),
  kpiTargetLoadDesc: document.getElementById("kpiTargetLoadDesc"),
  kpiSessionFocus: document.getElementById("kpiSessionFocus"),
  kpiSessionFocusDesc: document.getElementById("kpiSessionFocusDesc"),
  kpiRiskIndex: document.getElementById("kpiRiskIndex"),
  kpiRiskIndexDesc: document.getElementById("kpiRiskIndexDesc"),
  overloadAlert: document.getElementById("overloadAlert"),
  alertLoadVal: document.getElementById("alertLoadVal"),
  
  // Documento PDI
  docPlayerName: document.getElementById("docPlayerName"),
  docPlayerPos: document.getElementById("docPlayerPos"),
  docPlayerNum: document.getElementById("docPlayerNum"),
  docMicrocycleDay: document.getElementById("docMicrocycleDay"),
  pdiContextText: document.getElementById("pdiContextText"),
  docRoleOffensive: document.getElementById("docRoleOffensive"),
  docRoleDefensive: document.getElementById("docRoleDefensive"),
  
  docPhysicalBadge: document.getElementById("docPhysicalBadge"),
  docPhysicalName: document.getElementById("docPhysicalName"),
  docPhysicalDesc: document.getElementById("docPhysicalDesc"),
  docPhysicalTime: document.getElementById("docPhysicalTime"),
  docPhysicalIntensity: document.getElementById("docPhysicalIntensity"),
  
  docTechBadge: document.getElementById("docTechBadge"),
  docTechName: document.getElementById("docTechName"),
  docTechDesc: document.getElementById("docTechDesc"),
  docTechCoachFocus: document.getElementById("docTechCoachFocus"),
  docTechTime: document.getElementById("docTechTime"),
  docTechReps: document.getElementById("docTechReps"),
  
  pdiSectionFocusAreas: document.getElementById("pdiSectionFocusAreas"),
  improvementTasksContainer: document.getElementById("improvementTasksContainer"),
  
  btnExportPDF: document.getElementById("btnExportPDF"),
  printDate: document.getElementById("printDate"),
  
  // Modals
  playerModal: document.getElementById("playerModal"),
  inputPlayerName: document.getElementById("inputPlayerName"),
  inputPlayerPosition: document.getElementById("inputPlayerPosition"),
  inputPlayerNumber: document.getElementById("inputPlayerNumber"),
  btnCancelModal: document.getElementById("btnCancelModal"),
  btnConfirmModal: document.getElementById("btnConfirmModal"),
  
  tagsModal: document.getElementById("tagsModal"),
  tagsModalTitle: document.getElementById("tagsModalTitle"),
  tagsCheckboxList: document.getElementById("tagsCheckboxList"),
  inputCustomAspect: document.getElementById("inputCustomAspect"),
  btnAddCustomAspect: document.getElementById("btnAddCustomAspect"),
  btnSaveTags: document.getElementById("btnSaveTags"),

  // Modal de Edición de Tareas
  taskModal: document.getElementById("taskModal"),
  inputTaskAspect: document.getElementById("inputTaskAspect"),
  inputTaskName: document.getElementById("inputTaskName"),
  inputTaskCategory: document.getElementById("inputTaskCategory"),
  inputTaskDuration: document.getElementById("inputTaskDuration"),
  inputTaskVolume: document.getElementById("inputTaskVolume"),
  inputTaskMethodology: document.getElementById("inputTaskMethodology"),
  inputTaskCoachFocus: document.getElementById("inputTaskCoachFocus"),
  btnCancelTaskModal: document.getElementById("btnCancelTaskModal"),
  btnSaveTaskModal: document.getElementById("btnSaveTaskModal"),
  
  // Elementos de Evaluacion
  tabEvaluation: document.getElementById("tabEvaluation"),
  evaluationViewContainer: document.getElementById("evaluationViewContainer"),
  evalPlayerDropdown: document.getElementById("evalPlayerDropdown"),
  evalPlayerNameTitle: document.getElementById("evalPlayerNameTitle"),
  evalPlayerPositionTitle: document.getElementById("evalPlayerPositionTitle"),
  evalCriteriaContainer: document.getElementById("evalCriteriaContainer"),
  overallEvalScore: document.getElementById("overallEvalScore"),
  avgEvalTech: document.getElementById("avgEvalTech"),
  fillEvalTech: document.getElementById("fillEvalTech"),
  avgEvalPhys: document.getElementById("avgEvalPhys"),
  fillEvalPhys: document.getElementById("fillEvalPhys"),
  avgEvalTact: document.getElementById("avgEvalTact"),
  fillEvalTact: document.getElementById("fillEvalTact"),
  evalRecommendationText: document.getElementById("evalRecommendationText"),
  btnSaveEvaluation: document.getElementById("btnSaveEvaluation"),

  // Nuevas Pestañas y Vistas
  tabGameModel: document.getElementById("tabGameModel"),
  tabPositionalProfile: document.getElementById("tabPositionalProfile"),
  gameModelViewContainer: document.getElementById("gameModelViewContainer"),
  positionalProfileViewContainer: document.getElementById("positionalProfileViewContainer"),
  gameModelPhaseSelector: document.getElementById("gameModelPhaseSelector"),
  gameModelPhaseDesc: document.getElementById("gameModelPhaseDesc"),
  gamePrinciplesList: document.getElementById("gamePrinciplesList"),

  // Elementos de la Vista Perfil de Posición
  activeProfilePositionName: document.getElementById("activeProfilePositionName"),
  activeProfilePositionBadge: document.getElementById("activeProfilePositionBadge"),
  activeProfilePositionQuote: document.getElementById("activeProfilePositionQuote"),
  activeProfileTechList: document.getElementById("activeProfileTechList"),
  activeProfilePhysList: document.getElementById("activeProfilePhysList"),
  activeProfileTactList: document.getElementById("activeProfileTactList")
};

// ==========================================================================
// INICIALIZACIÓN
// ==========================================================================
window.addEventListener("DOMContentLoaded", () => {
  loadData();
  setupEventListeners();
  setupTacticalBoardEditor();
  updatePrintDate();
  renderApp();
});

// Versión de los datos — incrementar cuando haya cambios de estructura
const DATA_VERSION = "4.0";

// Cargar datos del localStorage o inicializar por defecto
function loadData() {
  // Comprobar si los datos guardados son de una versión anterior
  const savedVersion = localStorage.getItem("pdi_data_version");
  if (savedVersion !== DATA_VERSION) {
    // Migración: limpiar datos obsoletos y cargar los nuevos datos iniciales
    localStorage.removeItem("pdi_players");
    localStorage.removeItem("pdi_custom_aspects");
    localStorage.setItem("pdi_data_version", DATA_VERSION);
  }

  const storedPlayers = localStorage.getItem("pdi_players");
  if (storedPlayers) {
    state.players = JSON.parse(storedPlayers);
  } else {
    state.players = [...INITIAL_PLAYERS];
    savePlayersToStorage();
  }
  
  const storedCustom = localStorage.getItem("pdi_custom_aspects");
  if (storedCustom) {
    state.customAspects = JSON.parse(storedCustom);
  }

  const storedTasksOverride = localStorage.getItem("pdi_user_tasks_override");
  if (storedTasksOverride) {
    state.userTasksOverride = JSON.parse(storedTasksOverride);
  } else {
    state.userTasksOverride = {};
  }

  // Seleccionar el primer jugador por defecto si hay alguno
  if (state.players.length > 0) {
    state.selectedPlayerId = state.players[0].id;
  } else {
    state.selectedPlayerId = "";
  }
}


function savePlayersToStorage() {
  localStorage.setItem("pdi_players", JSON.stringify(state.players));
}

function saveCustomAspectsToStorage() {
  localStorage.setItem("pdi_custom_aspects", JSON.stringify(state.customAspects));
}

function saveUserTasksOverrideToStorage() {
  localStorage.setItem("pdi_user_tasks_override", JSON.stringify(state.userTasksOverride));
}

function updatePrintDate() {
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const yyyy = today.getFullYear();
  DOM.printDate.textContent = `Fecha: ${dd}/${mm}/${yyyy}`;
}

// ==========================================================================
// GESTIÓN DE EVENTOS (Event Listeners)
// ==========================================================================
function setupEventListeners() {
  // Lógica segura para el escudo del club (evita inline onerror en index.html)
  const clubShield = document.getElementById("clubShield");
  if (clubShield) {
    clubShield.addEventListener("error", () => {
      clubShield.style.display = "none";
      const fallback = document.getElementById("shieldFallback");
      if (fallback) fallback.style.display = "flex";
    });
  }

  // Cambio de Microciclo
  DOM.microcycleSelector.addEventListener("click", (e) => {
    const btn = e.target.closest(".micro-btn");
    if (!btn) return;
    
    // Cambiar clase activa en UI
    document.querySelectorAll(".micro-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    
    // Cambiar estado global
    state.currentMicrocycleDay = btn.dataset.day;
    renderPDIPlan();
  });
  
  // Cambio de jugador seleccionado en el dropdown
  DOM.playerDropdown.addEventListener("change", (e) => {
    state.selectedPlayerId = e.target.value;
    renderApp();
  });

  // Cambio de jugador en el dropdown de evaluación
  if (DOM.evalPlayerDropdown) {
    DOM.evalPlayerDropdown.addEventListener("change", (e) => {
      state.selectedPlayerId = e.target.value;
      renderApp();
    });
  }
  
  // Slider de carga física en el editor (auto-guardado)
  DOM.rangePhysicalLoad.addEventListener("input", (e) => {
    const val = parseInt(e.target.value);
    DOM.valPhysicalLoad.textContent = `${val}/5`;
    if (!state.selectedPlayerId) return;
    const player = state.players.find(p => p.id === state.selectedPlayerId);
    if (player) {
      player.physicalLoad = val;
      savePlayersToStorage();
      renderPlayerProfile();
      renderPDIPlan();
    }
  });

  // Nombre del jugador en el editor (auto-guardado)
  DOM.editPlayerName.addEventListener("input", (e) => {
    if (!state.selectedPlayerId) return;
    const player = state.players.find(p => p.id === state.selectedPlayerId);
    if (player) {
      player.name = e.target.value.trim() || "Jugador sin nombre";
      DOM.editorPlayerTitleName.textContent = player.name;
      savePlayersToStorage();
      populatePlayerDropdown();
      renderPlayerProfile();
    }
  });

  // Dorsal del jugador en el editor (auto-guardado)
  DOM.editPlayerNumber.addEventListener("input", (e) => {
    if (!state.selectedPlayerId) return;
    const player = state.players.find(p => p.id === state.selectedPlayerId);
    if (player) {
      player.number = e.target.value.trim() || "-";
      savePlayersToStorage();
      renderPlayerProfile();
    }
  });

  // Posición del jugador en el editor (auto-guardado)
  DOM.editPosition.addEventListener("change", (e) => {
    if (!state.selectedPlayerId) return;
    const player = state.players.find(p => p.id === state.selectedPlayerId);
    if (player) {
      player.position = e.target.value;
      savePlayersToStorage();
      populatePlayerDropdown();
      renderApp();
    }
  });
  
  // Botones de Abrir Modales
  DOM.btnAddPlayer.addEventListener("click", openAddPlayerModal);
  DOM.btnWelcomeAddPlayer.addEventListener("click", openAddPlayerModal);
  
  if (DOM.btnGoToEvaluation) {
    DOM.btnGoToEvaluation.addEventListener("click", () => {
      switchTab("evaluation");
    });
  }
  
  // Acciones en Modales
  DOM.btnCancelModal.addEventListener("click", closeAddPlayerModal);
  DOM.btnConfirmModal.addEventListener("click", saveNewPlayer);
  
  DOM.btnAddCustomAspect.addEventListener("click", addCustomAspect);
  DOM.btnSaveTags.addEventListener("click", applySelectedTags);

  // Tareas Event Listeners
  DOM.btnCancelTaskModal.addEventListener("click", closeTaskModal);
  DOM.btnSaveTaskModal.addEventListener("click", saveTaskModalChange);
  
  // Cerrar modales clickando fuera
  window.addEventListener("click", (e) => {
    if (e.target === DOM.playerModal) closeAddPlayerModal();
    if (e.target === DOM.tagsModal) closeTagsModal();
    if (e.target === DOM.taskModal) closeTaskModal();
  });
  
  // Eliminar Jugador Activo
  DOM.btnDeletePlayer.addEventListener("click", deleteCurrentPlayer);

  // Exportar PDF
  DOM.btnExportPDF.addEventListener("click", () => {
    window.print();
  });

  // Cambio de Pestañas
  const tabBtns = [DOM.tabPDI, DOM.tabProfile, DOM.tabSquad, DOM.tabEvaluation, DOM.tabGameModel, DOM.tabPositionalProfile];
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });

  // Eventos para el selector de posiciones en la pestaña Perfil por Posición
  document.querySelectorAll(".position-tab-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".position-tab-btn").forEach(b => b.classList.remove("active"));
      e.currentTarget.classList.add("active");
      const pos = e.currentTarget.getAttribute("data-position");
      renderPositionalProfile(pos);
    });
  });

  // Eventos para los desplegables de perfil posicional (Técnico, Físico, Táctico)
  document.querySelectorAll(".profile-collapse-header").forEach(header => {
    header.addEventListener("click", () => {
      const targetId = header.getAttribute("data-target");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.classList.toggle("active");
        header.classList.toggle("active");
      }
    });
  });

  // Eventos para el selector de fases en la pestaña Modelo de Juego
  if (DOM.gameModelPhaseSelector) {
    DOM.gameModelPhaseSelector.addEventListener("click", (e) => {
      const btn = e.target.closest(".position-tab-btn");
      if (!btn) return;
      
      // Cambiar clase activa en la UI
      DOM.gameModelPhaseSelector.querySelectorAll(".position-tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      // Cambiar estado y re-renderizar
      state.activeGameModelPhase = parseInt(btn.dataset.phase);
      renderGameModelPrinciples();
    });
  }

  DOM.btnSaveEvaluation.addEventListener("click", savePlayerEvaluation);

  // Acceso directo a edición desde la barra lateral
  DOM.btnEditProfileShortcut.addEventListener("click", () => {
    switchTab("profile");
  });

  // Registrar jugador desde pestaña de plantilla
  DOM.btnSquadAddPlayer.addEventListener("click", openAddPlayerModal);
}

// Conmutar pestaña activa
function switchTab(tabName) {
  state.activeTab = tabName;
  
  // Actualizar botones de pestaña en la UI
  document.querySelectorAll(".tab-btn").forEach(btn => {
    if (btn.dataset.tab === tabName) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // Cambiar clases del layout principal
  DOM.dashboardGrid.className = `dashboard-grid tab-${tabName}-active`;
  
  renderApp();
}

// ==========================================================================
// RENDERIZADO GENERAL Y CONTROLADOR DE VISTAS
// ==========================================================================
function renderApp() {
  populatePlayerDropdown();
  
  // Mostrar Día de Microciclo sólo en Plan PDI y Evaluación
  if (DOM.microcycleContainer) {
    if (state.activeTab === "pdi" || state.activeTab === "evaluation") {
      DOM.microcycleContainer.style.display = "flex";
    } else {
      DOM.microcycleContainer.style.display = "none";
    }
  }
  
  if (state.players.length === 0) {
    DOM.welcomeCard.style.display = "flex";
    DOM.pdiOutputContainer.style.display = "none";
    DOM.playerSummaryCard.style.display = "none";
    DOM.pdiViewContainer.style.display = "flex";
    DOM.profileViewContainer.style.display = "none";
    DOM.squadViewContainer.style.display = "none";
  } else {
    DOM.welcomeCard.style.display = "none";
    
    // Conmutar secciones
    if (state.activeTab === "pdi") {
      DOM.pdiViewContainer.style.display = "flex";
      DOM.profileViewContainer.style.display = "none";
      DOM.squadViewContainer.style.display = "none";
      DOM.evaluationViewContainer.style.display = "none";
      DOM.gameModelViewContainer.style.display = "none";
      DOM.positionalProfileViewContainer.style.display = "none";
      
      renderPlayerProfile();
      renderPDIPlan();
    } else if (state.activeTab === "profile") {
      DOM.pdiViewContainer.style.display = "none";
      DOM.profileViewContainer.style.display = "flex";
      DOM.squadViewContainer.style.display = "none";
      DOM.evaluationViewContainer.style.display = "none";
      DOM.gameModelViewContainer.style.display = "none";
      DOM.positionalProfileViewContainer.style.display = "none";
      
      renderPlayerEditor();
    } else if (state.activeTab === "squad") {
      DOM.pdiViewContainer.style.display = "none";
      DOM.profileViewContainer.style.display = "none";
      DOM.squadViewContainer.style.display = "flex";
      DOM.evaluationViewContainer.style.display = "none";
      DOM.gameModelViewContainer.style.display = "none";
      DOM.positionalProfileViewContainer.style.display = "none";
      
      renderSquadDashboard();
    } else if (state.activeTab === "evaluation") {
      DOM.pdiViewContainer.style.display = "none";
      DOM.profileViewContainer.style.display = "none";
      DOM.squadViewContainer.style.display = "none";
      DOM.evaluationViewContainer.style.display = "flex";
      DOM.gameModelViewContainer.style.display = "none";
      DOM.positionalProfileViewContainer.style.display = "none";
      
      renderPlayerEvaluation();
    } else if (state.activeTab === "gamemodel") {
      DOM.pdiViewContainer.style.display = "none";
      DOM.profileViewContainer.style.display = "none";
      DOM.squadViewContainer.style.display = "none";
      DOM.evaluationViewContainer.style.display = "none";
      DOM.gameModelViewContainer.style.display = "flex";
      DOM.positionalProfileViewContainer.style.display = "none";
      
      // Sincronizar clases activas en los botones de fase
      if (DOM.gameModelPhaseSelector) {
        DOM.gameModelPhaseSelector.querySelectorAll(".position-tab-btn").forEach(btn => {
          if (parseInt(btn.getAttribute("data-phase")) === (state.activeGameModelPhase || 1)) {
            btn.classList.add("active");
          } else {
            btn.classList.remove("active");
          }
        });
      }
      
      renderGameModelPrinciples();
    } else if (state.activeTab === "positionalprofile") {
      DOM.pdiViewContainer.style.display = "none";
      DOM.profileViewContainer.style.display = "none";
      DOM.squadViewContainer.style.display = "none";
      DOM.evaluationViewContainer.style.display = "none";
      DOM.gameModelViewContainer.style.display = "none";
      DOM.positionalProfileViewContainer.style.display = "flex";

      // Obtener posición del jugador seleccionado para mostrarla por defecto en la pestaña
      let currentPos = "Portero";
      if (state.selectedPlayerId) {
        const player = state.players.find(p => p.id === state.selectedPlayerId);
        if (player) currentPos = player.position;
      }
      
      // Sincronizar clases activas en los botones de selección posicional de la pestaña
      document.querySelectorAll(".position-tab-btn").forEach(btn => {
        if (btn.getAttribute("data-position") === currentPos) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });

      renderPositionalProfile(currentPos);
    }
  }
}

// Rellenar el selector de jugadores
function populatePlayerDropdown() {
  DOM.playerDropdown.innerHTML = "";
  if (DOM.evalPlayerDropdown) {
    DOM.evalPlayerDropdown.innerHTML = "";
  }

  if (state.players.length === 0) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "Sin jugadores registrados";
    DOM.playerDropdown.appendChild(opt);

    if (DOM.evalPlayerDropdown) {
      const opt2 = document.createElement("option");
      opt2.value = "";
      opt2.textContent = "Sin jugadores registrados";
      DOM.evalPlayerDropdown.appendChild(opt2);
    }
    return;
  }
  
  state.players.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = `${p.name} (Dorsal ${p.number} - ${p.position})`;
    if (p.id === state.selectedPlayerId) {
      opt.selected = true;
    }
    DOM.playerDropdown.appendChild(opt);

    if (DOM.evalPlayerDropdown) {
      const opt2 = document.createElement("option");
      opt2.value = p.id;
      opt2.textContent = `${p.name} (Dorsal ${p.number} - ${p.position})`;
      if (p.id === state.selectedPlayerId) {
        opt2.selected = true;
      }
      DOM.evalPlayerDropdown.appendChild(opt2);
    }
  });
}

// Renderizar la ficha resumen del jugador (barra lateral)
function renderPlayerProfile() {
  if (!state.selectedPlayerId) return;
  const player = state.players.find(p => p.id === state.selectedPlayerId);
  if (!player) return;
  
  DOM.summaryPlayerName.textContent = player.name;
  DOM.summaryPlayerPos.textContent = player.position;
  DOM.summaryPlayerNumber.textContent = player.number;
  
  // Carga física (badge con color)
  const loadVal = parseInt(player.physicalLoad);
  let loadText = "Óptimo";
  DOM.summaryLoadBadge.className = "summary-load-badge";
  
  if (loadVal <= 2) {
    loadText = `Fresco (${loadVal}/5)`;
  } else if (loadVal === 3) {
    loadText = `Óptimo (${loadVal}/5)`;
    DOM.summaryLoadBadge.classList.add("warning");
  } else {
    loadText = `Fatiga Crítica (${loadVal}/5)`;
    DOM.summaryLoadBadge.classList.add("danger");
  }
  DOM.summaryLoadBadge.textContent = loadText;
  
  // Renderizar etiquetas de Virtudes (con badge de categoría)
  DOM.summaryEnhanceTags.innerHTML = "";
  if (player.enhance && player.enhance.length > 0) {
    player.enhance.forEach(tagText => {
      const cat = getAspectCategory(tagText, player.position);
      const tag = document.createElement("span");
      tag.className = `tag tag-enhance${cat ? ` tag-cat-${cat}` : ''}`;
      const catBadge = cat ? `<span class="tag-cat-badge">${CAT_ICONS[cat]}</span>` : "⭐";
      tag.innerHTML = `${catBadge} ${tagText}`;
      DOM.summaryEnhanceTags.appendChild(tag);
    });
  } else {
    const empty = document.createElement("span");
    empty.className = "tag empty";
    empty.textContent = "Ninguna virtud añadida";
    DOM.summaryEnhanceTags.appendChild(empty);
  }
  
  // Renderizar etiquetas de Defectos (con badge de categoría)
  DOM.summaryImproveTags.innerHTML = "";
  if (player.improve && player.improve.length > 0) {
    player.improve.forEach(tagText => {
      const cat = getAspectCategory(tagText, player.position);
      const tag = document.createElement("span");
      tag.className = `tag improve tag-improve${cat ? ` tag-cat-${cat}` : ''}`;
      const catBadge = cat ? `<span class="tag-cat-badge">${CAT_ICONS[cat]}</span>` : "⚠️";
      tag.innerHTML = `${catBadge} ${tagText}`;
      DOM.summaryImproveTags.appendChild(tag);
    });
  } else {
    const empty = document.createElement("span");
    empty.className = "tag empty";
    empty.textContent = "Ningún aspecto a mejorar";
    DOM.summaryImproveTags.appendChild(empty);
  }
}

// Renderizar el editor principal del jugador (Ficha de Jugador)
function renderPlayerEditor() {
  if (!state.selectedPlayerId) return;
  const player = state.players.find(p => p.id === state.selectedPlayerId);
  if (!player) return;
  
  DOM.editPlayerName.value = player.name;
  DOM.editPlayerNumber.value = player.number;
  DOM.editorPlayerTitleName.textContent = player.name;
  DOM.editPosition.value = player.position;
  DOM.rangePhysicalLoad.value = player.physicalLoad;
  DOM.valPhysicalLoad.textContent = `${player.physicalLoad}/5`;
  
  // Renderizar etiquetas de Virtudes (con badge de categoría)
  DOM.enhanceTags.innerHTML = "";
  if (player.enhance && player.enhance.length > 0) {
    player.enhance.forEach(tagText => {
      const cat = getAspectCategory(tagText, player.position);
      const tag = document.createElement("span");
      tag.className = `tag tag-enhance${cat ? ` tag-cat-${cat}` : ''}`;
      const catBadge = cat ? `<span class="tag-cat-badge">${CAT_ICONS[cat]}</span>` : "⭐";
      tag.innerHTML = `${catBadge} ${tagText}`;
      DOM.enhanceTags.appendChild(tag);
    });
  } else {
    const empty = document.createElement("span");
    empty.className = "tag empty";
    empty.textContent = "Ninguna virtud añadida";
    DOM.enhanceTags.appendChild(empty);
  }
  
  // Renderizar etiquetas de Defectos (con badge de categoría)
  DOM.improveTags.innerHTML = "";
  if (player.improve && player.improve.length > 0) {
    player.improve.forEach(tagText => {
      const cat = getAspectCategory(tagText, player.position);
      const tag = document.createElement("span");
      tag.className = `tag improve tag-improve${cat ? ` tag-cat-${cat}` : ''}`;
      const catBadge = cat ? `<span class="tag-cat-badge">${CAT_ICONS[cat]}</span>` : "⚠️";
      tag.innerHTML = `${catBadge} ${tagText}`;
      DOM.improveTags.appendChild(tag);
    });
  } else {
    const empty = document.createElement("span");
    empty.className = "tag empty";
    empty.textContent = "Ningún aspecto a mejorar";
    DOM.improveTags.appendChild(empty);
  }
}

// Renderizar la cuadrícula del tablero de la plantilla
function renderSquadDashboard() {
  DOM.squadCountText.textContent = `Total de Jugadores registrados: ${state.players.length}`;
  DOM.squadGrid.innerHTML = "";
  
  // Crear tarjeta para cada jugador
  state.players.forEach(player => {
    const card = document.createElement("div");
    card.className = "squad-player-card";
    card.dataset.id = player.id;
    
    // Obtener iniciales
    const nameParts = player.name.trim().split(" ");
    const initials = nameParts.map(w => w[0]).slice(0, 2).join("").toUpperCase();
    
    // Valores de carga
    const loadVal = parseInt(player.physicalLoad);
    let loadLabel = "Fresco";
    let loadClass = "squad-load-fill-1";
    
    if (loadVal === 3) {
      loadLabel = "Óptimo";
      loadClass = "squad-load-fill-3";
    } else if (loadVal >= 4) {
      loadLabel = "Fatiga Crítica";
      loadClass = "squad-load-fill-4";
    }
    const loadPercentage = (loadVal / 5) * 100;
    
    // Virtudes y debilidades a nivel de resumen
    let virtuesHTML = "";
    if (player.enhance && player.enhance.length > 0) {
      virtuesHTML = `<div class="squad-aspect-item" title="${player.enhance.join(', ')}">🎯 ${player.enhance.slice(0, 2).join(", ")}</div>`;
    } else {
      virtuesHTML = `<div class="squad-aspect-item italic opacity-60">Sin virtudes asignadas</div>`;
    }
    
    let improveHTML = "";
    if (player.improve && player.improve.length > 0) {
      improveHTML = `<div class="squad-aspect-item" title="${player.improve.join(', ')}">⚠️ ${player.improve.slice(0, 2).join(", ")}</div>`;
    } else {
      improveHTML = `<div class="squad-aspect-item italic opacity-60">Sin debilidades asignadas</div>`;
    }
    
    card.innerHTML = `
      <div class="squad-player-header">
        <div class="squad-player-avatar">${initials}</div>
        <div class="squad-player-meta">
          <div class="squad-player-name" title="${player.name}">${player.name}</div>
          <div class="squad-player-sub">${player.position}</div>
        </div>
        <div class="squad-player-number-badge">${player.number}</div>
      </div>
      
      <div class="squad-load-indicator">
        <div class="squad-load-label">
          <span>Estado Físico</span>
          <span>${loadLabel} (${loadVal}/5)</span>
        </div>
        <div class="squad-load-bar-bg">
          <div class="squad-load-bar-fill ${loadClass}" style="width: ${loadPercentage}%;"></div>
        </div>
      </div>
      
      <div class="squad-player-aspects">
        ${virtuesHTML}
        ${improveHTML}
      </div>
    `;
    
    // Al hacer clic, seleccionar jugador y volver a Plan PDI
    card.addEventListener("click", () => {
      state.selectedPlayerId = player.id;
      switchTab("pdi");
    });
    
    DOM.squadGrid.appendChild(card);
  });
  
  // Agregar tarjeta para añadir nuevo jugador al final
  const addCard = document.createElement("div");
  addCard.className = "squad-add-player-card";
  addCard.innerHTML = `
    <div class="squad-add-icon">➕</div>
    <div class="squad-add-text">Registrar Jugador</div>
  `;
  addCard.addEventListener("click", openAddPlayerModal);
  DOM.squadGrid.appendChild(addCard);
}

// ==========================================================================
// MOTOR DE REGLAS PDI (Generación dinámica del plan de entrenamiento)
// ==========================================================================
function renderPDIPlan() {
  if (!state.selectedPlayerId) return;
  const player = state.players.find(p => p.id === state.selectedPlayerId);
  if (!player) return;

  const day = state.currentMicrocycleDay;
  const microcycle = MICROCICLE_DETAILS[day];
  const isHighLoad = parseInt(player.physicalLoad) >= 4;
  
  // --- ACTUALIZACIÓN DE KPIS SUPERIORES ---
  
  // 1. Intensidad Recomendada
  if (isHighLoad) {
    DOM.kpiTargetLoad.textContent = "REDUCIDA";
    DOM.kpiTargetLoadDesc.textContent = "Ajustado por alto riesgo de lesión";
  } else {
    DOM.kpiTargetLoad.textContent = microcycle.intensity.toUpperCase();
    DOM.kpiTargetLoadDesc.textContent = "Nivel óptimo para el día del ciclo";
  }
  
  // 2. Foco Metodológico
  if (isHighLoad) {
    DOM.kpiSessionFocus.textContent = "PREVENCIÓN";
    DOM.kpiSessionFocusDesc.textContent = "Descarga muscular activa";
  } else {
    DOM.kpiSessionFocus.textContent = microcycle.focus;
    DOM.kpiSessionFocusDesc.textContent = "Según Periodización Táctica";
  }
  
  // 3. Índice de Riesgo de Lesión
  DOM.kpiRiskIndex.className = "kpi-card risk-index"; // Reiniciar
  const loadVal = parseInt(player.physicalLoad);
  if (loadVal <= 2) {
    DOM.kpiRiskIndex.textContent = "BAJO";
    DOM.kpiRiskIndexDesc.textContent = "Capacidad física excelente";
  } else if (loadVal === 3) {
    DOM.kpiRiskIndex.textContent = "MODERADO";
    DOM.kpiRiskIndexDesc.textContent = "Carga fisiológica estándar";
    DOM.kpiRiskIndex.classList.add("warning");
  } else { // 4 o 5
    DOM.kpiRiskIndex.textContent = "ALTO RIESGO";
    DOM.kpiRiskIndexDesc.textContent = "¡Fatiga y sobrecarga detectadas!";
    DOM.kpiRiskIndex.classList.add("danger");
  }

  // Alerta de Sobrecarga Visual
  if (loadVal >= 5) {
    DOM.overloadAlert.style.display = "flex";
    DOM.alertLoadVal.textContent = "5/5";
  } else {
    DOM.overloadAlert.style.display = "none";
  }

  // --- RENDER DEL DOCUMENTO PDI OFICIAL ---
  DOM.docPlayerName.textContent = player.name;
  DOM.docPlayerPos.textContent = player.position;
  DOM.docPlayerNum.textContent = player.number;
  DOM.docMicrocycleDay.textContent = microcycle.name;
  
  // 1. Contexto Metodológico
  DOM.pdiContextText.textContent = microcycle.context;

  // 3. Rol en Modelo de Juego (Sección 3)
  const profile = GAME_MODEL_PROFILES[player.position];
  if (profile) {
    DOM.docRoleOffensive.textContent = profile.offensive;
    DOM.docRoleDefensive.textContent = profile.defensive;
  } else {
    DOM.docRoleOffensive.textContent = "-";
    DOM.docRoleDefensive.textContent = "-";
  }

  // Si el día seleccionado es MATCH DAY, el PDI es de competición pura
  if (day === "MD") {
    renderMatchDayPlan();
    return;
  }

  // Recuperar Ejercicios Base
  let physicalDrill, techDrill;
  
  if (isHighLoad) {
    // Si la carga acumulada es alta, se ignora el plan físico y técnico habituales y se aplica la regla de prevención
    physicalDrill = PREVENTIVE_DRILLS.HighLoad.physical;
    techDrill = PREVENTIVE_DRILLS.HighLoad.tech;
  } else {
    // En condiciones normales, cargamos los ejercicios específicos según la Posición y el Día del Microciclo
    const posDrills = DRILL_LIBRARY[player.position];
    if (posDrills && posDrills[day]) {
      physicalDrill = posDrills[day].physical;
      techDrill = posDrills[day].tech;
    } else {
      // Fallback genérico por si falla el mapeo
      physicalDrill = { name: "Carrera continua y estiramientos", desc: "Trabajo regenerativo adaptado.", duration: "10 min", intensity: "Baja" };
      techDrill = { name: "Rondo de control y pase", desc: "Rondo dinámico en grupos pequeños.", coachFocus: "Foco en la velocidad del pase.", duration: "15 min", reps: "3 series" };
    }
  }

  // Rellenar Ficha Física
  DOM.docPhysicalBadge.textContent = "FÍSICO / PREVENTIVO";
  DOM.docPhysicalName.textContent = physicalDrill.name;
  DOM.docPhysicalDesc.textContent = physicalDrill.desc;
  DOM.docPhysicalTime.textContent = physicalDrill.duration;
  DOM.docPhysicalIntensity.textContent = physicalDrill.intensity;

  // Rellenar Ficha Técnica-Táctica
  DOM.docTechBadge.textContent = isHighLoad ? "TÁCTICO ADAPTADO" : "ESPECÍFICO POSICIÓN";
  DOM.docTechName.textContent = techDrill.name;
  DOM.docTechDesc.textContent = techDrill.desc;
  DOM.docTechCoachFocus.textContent = techDrill.coachFocus;
  DOM.docTechTime.textContent = techDrill.duration;
  DOM.docTechReps.textContent = techDrill.reps;

  // 4. Tareas de Mejora Individual (Sección 5)
  DOM.pdiSectionFocusAreas.style.display = "block";
  renderImprovementTasks(player, isHighLoad);
}

// Generar una versión alternativa del documento PDI cuando es día de partido
function renderMatchDayPlan() {
  DOM.docPhysicalBadge.textContent = "COMPETICIÓN";
  DOM.docPhysicalName.textContent = "Calentamiento Pre-Partido Pautado";
  DOM.docPhysicalDesc.textContent = "Fase 1: Movilidad articular y activación de core (8 min). Fase 2: Rondo rápido a un toque (5 min). Fase 3: Aceleraciones progresivas y sprints cortos con cambios de dirección (4 min).";
  DOM.docPhysicalTime.textContent = "20 min";
  DOM.docPhysicalIntensity.textContent = "Submáxima a Máxima";

  DOM.docTechBadge.textContent = "PAUTA TÁCTICA";
  DOM.docTechName.textContent = "Rol y Consignas Tácticas del Entrenador";
  DOM.docTechDesc.textContent = "Charla técnica colectiva: Estructura, bloque defensivo, transiciones ofensivas rápidas y responsabilidades de marca a balón parado.";
  DOM.docTechCoachFocus.textContent = "Máxima comunicación, concentración y actitud defensiva ganadora desde el minuto 1.";
  DOM.docTechTime.textContent = "15 min (Charla)";
  DOM.docTechReps.textContent = "1 Sesión previa";

  DOM.pdiSectionFocusAreas.style.display = "none";
}

// Renderiza las tarjetas de tarea de mejora para todos los aspectos a mejorar del jugador
function renderImprovementTasks(player, isHighLoad) {
  const container = DOM.improvementTasksContainer;
  container.innerHTML = "";

  const catLabel = { physical: "Físico", technical: "Técnico", tactical: "Táctico · Modelo 4P" };
  const catIcon  = { physical: "🏃", technical: "⚽", tactical: "🧠" };
  const catCss   = { physical: "task-physical", technical: "task-technical", tactical: "task-tactical" };

  // Si el día es de alta carga, mostrar aviso de adaptación
  if (isHighLoad) {
    const alert = document.createElement("div");
    alert.className = "task-overload-note";
    alert.innerHTML = `<span class="task-overload-icon">⚡</span><span><strong>Sesión adaptada por fatiga:</strong> Las tareas de mejora se convierten en revisión analítica de video (10 min con el entrenador) para no añadir carga física.</span>`;
    container.appendChild(alert);
  }

  // Si el jugador no tiene aspectos a mejorar
  if (!player.improve || player.improve.length === 0) {
    const empty = document.createElement("div");
    empty.className = "task-empty-state";
    empty.innerHTML = `<span class="task-empty-icon">✅</span><span>No hay aspectos a mejorar definidos. Ve a <strong>Ficha de Jugador</strong> para añadir los puntos de mejora del jugador.</span>`;
    container.appendChild(empty);
    return;
  }

  const positionTasks = TASKS_BY_CRITERION[player.position] || {};

  player.improve.forEach((aspectName, index) => {
    // Buscar si hay sobreescritura de usuario
    const overrideKey = `${player.position}::${aspectName}`;
    const userOverride = state.userTasksOverride[overrideKey];
    
    // Obtener la tarea (priorizando la del usuario y luego la predefinida)
    const task = userOverride || positionTasks[aspectName];

    const card = document.createElement("div");
    card.className = "improvement-task-card";

    // Si existe tarea (ya sea de usuario o por defecto)
    if (task) {
      const catClass = catCss[task.category] || "task-custom";
      const catLabelText = catLabel[task.category] || "Personalizado";
      const catIconText = catIcon[task.category] || "📌";
      const canvasId = `canvas_task_${index}`;

      card.innerHTML = `
        <div class="task-card-header">
          <div class="task-number">${index + 1}</div>
          <div class="task-main">
            <div class="task-aspect-name">⚠️ Aspecto: ${aspectName} ${userOverride ? '<span style="color:var(--color-gold); font-size:9px; font-weight:bold;">[Personalizado]</span>' : ''}</div>
            <div class="task-title">${task.taskName}</div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <button class="btn btn-secondary btn-edit-task" data-aspect="${aspectName}" style="padding: 4px 8px; font-size: 0.72rem; height: auto;">✏️ Editar Croquis</button>
            <span class="task-cat-badge ${catClass}">${catIconText} ${catLabelText}</span>
          </div>
        </div>
        <div class="task-card-body">
          <!-- PIZARRA TÁCTICA DEL EJERCICIO -->
          <div class="task-visual-diagram">
            <canvas class="task-card-canvas" width="480" height="300" id="${canvasId}"></canvas>
          </div>
          
          <div class="task-methodology">
            <span class="task-label">📋 Metodología</span>
            <p>${task.methodology}</p>
          </div>
          <div class="task-specs-row">
            <div class="task-spec-item">
              <span class="task-spec-label">⏱ Duración</span>
              <span class="task-spec-value">${task.duration}</span>
            </div>
            <div class="task-spec-item">
              <span class="task-spec-label">🔁 Volumen</span>
              <span class="task-spec-value">${task.volume}</span>
            </div>
          </div>
          <div class="task-coach-focus">
            <span class="task-label">🎯 Foco del Entrenador</span>
            <p>${task.coachFocus}</p>
          </div>
        </div>
      `;
      
      container.appendChild(card);
      
      // Dibujar el canvas táctico
      const canvasEl = document.getElementById(canvasId);
      if (canvasEl) {
        const graphics = task.graphics || generateDefaultGraphics(player.position, task.category, aspectName);
        drawBoardStatic(canvasEl, graphics);
      }
    } else {
      // Fallback para aspectos personalizados no catalogados aún
      const canvasId = `canvas_task_${index}`;
      card.innerHTML = `
        <div class="task-card-header">
          <div class="task-number">${index + 1}</div>
          <div class="task-main">
            <div class="task-aspect-name">⚠️ Aspecto: ${aspectName}</div>
            <div class="task-title">Sin Ejercicio Asignado</div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <button class="btn btn-primary btn-edit-task" data-aspect="${aspectName}" style="padding: 4px 8px; font-size: 0.72rem; height: auto;">➕ Definir Croquis</button>
            <span class="task-cat-badge task-custom">✏️ Personalizado</span>
          </div>
        </div>
        <div class="task-card-body">
          <div class="task-visual-diagram">
            <canvas class="task-card-canvas" width="480" height="300" id="${canvasId}"></canvas>
          </div>
          <div class="task-methodology">
            <span class="task-label">📋 Metodología</span>
            <p>Aún no has definido una tarea específica para esta cualidad. Pulsa en <strong>Definir Croquis</strong> para crearla.</p>
          </div>
          <div class="task-specs-row">
            <div class="task-spec-item">
              <span class="task-spec-label">⏱ Duración</span>
              <span class="task-spec-value">10-15 min</span>
            </div>
            <div class="task-spec-item">
              <span class="task-spec-label">🔁 Volumen</span>
              <span class="task-spec-value">A definir</span>
            </div>
          </div>
          <div class="task-coach-focus">
            <span class="task-label">🎯 Foco del Entrenador</span>
            <p>Diseñar con el cuerpo técnico un ejercicio adaptado al modelo de juego del equipo.</p>
          </div>
        </div>
      `;
      
      container.appendChild(card);

      const canvasEl = document.getElementById(canvasId);
      if (canvasEl) {
        // Al ser personalizado vacío, dibujar un campo limpio inicial
        drawBoardStatic(canvasEl, []);
      }
    }
  });

  // Agregar los event listeners a los botones de editar/definir tareas recién creados
  container.querySelectorAll(".btn-edit-task").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const aspect = e.currentTarget.getAttribute("data-aspect");
      openTaskModal(player.position, aspect);
    });
  });
}

// ==========================================================================
// PIZARRA TÁCTICA INTERACTIVA (EDITOR Y VISOR)
// ==========================================================================

// Variables para el editor táctico activo
let editorBoardState = {
  elements: [],
  activeTool: "select", // select, player-home, player-away, cone, ball, arrow-run, arrow-pass
  selectedElementId: null,
  isDrawingArrow: false,
  arrowStart: null,
  arrowEnd: null,
  draggedElementId: null,
  dragOffset: { x: 0, y: 0 }
};

// Dibuja el fondo del campo de fútbol (Pizarra verde)
function drawTacticalField(ctx, w, h) {
  // Fondo de césped verde oscuro con patrón de franjas vertical sutil
  ctx.fillStyle = "#112818";
  ctx.fillRect(0, 0, w, h);
  
  ctx.fillStyle = "#0c1e12";
  const numStripes = 8;
  const stripeWidth = w / numStripes;
  for (let i = 0; i < numStripes; i += 2) {
    ctx.fillRect(i * stripeWidth, 0, stripeWidth, h);
  }

  // Líneas del campo (color blanco semitransparente)
  ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
  ctx.lineWidth = 2;
  
  // Línea exterior
  const margin = 10;
  ctx.strokeRect(margin, margin, w - margin*2, h - margin*2);

  // Línea de medio campo o línea vertical divisoria
  ctx.beginPath();
  ctx.moveTo(w / 2, margin);
  ctx.lineTo(w / 2, h - margin);
  ctx.stroke();

  // Círculo central
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.15, 0, 2 * Math.PI);
  ctx.stroke();
  
  // Punto central
  ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 3, 0, 2 * Math.PI);
  ctx.fill();

  // Áreas (Izquierda y Derecha)
  const areaH = h * 0.55;
  const areaW = w * 0.15;
  const areaY = (h - areaH) / 2;

  // Área izquierda
  ctx.strokeRect(margin, areaY, areaW, areaH);
  
  // Área chica izquierda
  ctx.strokeRect(margin, areaY + areaH * 0.25, areaW * 0.4, areaH * 0.5);

  // Área derecha
  ctx.strokeRect(w - margin - areaW, areaY, areaW, areaH);
  
  // Área chica derecha
  ctx.strokeRect(w - margin - (areaW * 0.4), areaY + areaH * 0.25, areaW * 0.4, areaH * 0.5);
  
  // Semicírculos de área
  ctx.beginPath();
  ctx.arc(margin + areaW, h / 2, areaH * 0.2, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.arc(w - margin - areaW, h / 2, areaH * 0.2, Math.PI / 2, -Math.PI / 2);
  ctx.stroke();

  // Porterías (Izquierda y Derecha)
  ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
  ctx.lineWidth = 3;
  const goalH = h * 0.22;
  const goalY = (h - goalH) / 2;
  
  ctx.strokeRect(margin - 4, goalY, 4, goalH);
  ctx.strokeRect(w - margin, goalY, 4, goalH);
}

// Dibuja los elementos tácticos (Fichas, Conos, Flechas)
function renderBoardElements(ctx, elements, w, h, selectedId = null, previewArrow = null) {
  // Primero dibujamos las flechas para que queden por debajo de las fichas
  elements.forEach(el => {
    if (el.type === "arrow-run" || el.type === "arrow-pass") {
      drawArrow(ctx, el, selectedId === el.id);
    }
  });

  // Si hay previsualización de flecha activa en el editor
  if (previewArrow) {
    drawArrow(ctx, previewArrow, false, true);
  }

  // Dibujamos los objetos (Fichas, Conos, Balón)
  elements.forEach(el => {
    if (el.type === "player-home" || el.type === "player-away") {
      drawPlayer(ctx, el, selectedId === el.id);
    } else if (el.type === "cone") {
      drawCone(ctx, el, selectedId === el.id);
    } else if (el.type === "ball") {
      drawBall(ctx, el, selectedId === el.id);
    }
  });
}

// Auxiliar: Dibuja un jugador (Ficha redonda)
function drawPlayer(ctx, p, isSelected) {
  const radius = 12;
  
  // Sombra de la ficha
  ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;

  ctx.beginPath();
  ctx.arc(p.x, p.y, radius, 0, 2 * Math.PI);
  
  if (p.type === "player-home") {
    ctx.fillStyle = "#1e40af"; // Azul oscuro premium
  } else {
    ctx.fillStyle = "#b91c1c"; // Rojo oscuro premium
  }
  ctx.fill();
  
  // Quitar sombra para el contorno
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  ctx.strokeStyle = isSelected ? "var(--color-warning)" : "#ffffff";
  ctx.lineWidth = isSelected ? 3 : 2;
  ctx.stroke();

  // Texto o Dorsal
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 9px 'Outfit', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(p.label || "", p.x, p.y + 0.5);
}

// Auxiliar: Dibuja un cono de entrenamiento (triángulo naranja)
function drawCone(ctx, c, isSelected) {
  const size = 18;
  
  ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 2;

  ctx.fillStyle = "#f59e0b"; // Naranja
  ctx.strokeStyle = isSelected ? "var(--color-warning)" : "#d97706";
  ctx.lineWidth = isSelected ? 2.5 : 1.5;

  ctx.beginPath();
  ctx.moveTo(c.x, c.y - size/2);
  ctx.lineTo(c.x + size/2, c.y + size/2);
  ctx.lineTo(c.x - size/2, c.y + size/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Quitar sombra
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // Franja blanca del cono
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(c.x - size/4, c.y + size/6, size/2, size/5);
}

// Auxiliar: Dibuja un balón
function drawBall(ctx, b, isSelected) {
  const radius = 7;

  ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 1.5;

  ctx.beginPath();
  ctx.arc(b.x, b.y, radius, 0, 2 * Math.PI);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  ctx.strokeStyle = isSelected ? "var(--color-warning)" : "#000000";
  ctx.lineWidth = isSelected ? 2 : 1;
  ctx.stroke();

  // Pentágonos negros simplificados
  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.arc(b.x, b.y, radius * 0.4, 0, 2 * Math.PI);
  ctx.fill();
}

// Auxiliar: Dibuja una flecha (Pase o Carrera)
function drawArrow(ctx, a, isSelected, isPreview = false) {
  const headLength = 10;
  const angle = Math.atan2(a.y2 - a.y1, a.x2 - a.x1);

  ctx.strokeStyle = isPreview ? "rgba(245, 158, 11, 0.6)" : (a.type === "arrow-run" ? "#fbbf24" : "#cbd5e1");
  ctx.lineWidth = isSelected ? 3.5 : 2;
  
  if (a.type === "arrow-pass") {
    // Línea discontinua para pases
    ctx.setLineDash([6, 5]);
  } else {
    ctx.setLineDash([]);
  }

  // Dibujar cuerpo de la flecha
  ctx.beginPath();
  ctx.moveTo(a.x1, a.y1);
  ctx.lineTo(a.x2, a.y2);
  ctx.stroke();
  
  // Resetear trazo discontinuo
  ctx.setLineDash([]);

  // Dibujar punta de la flecha
  ctx.fillStyle = ctx.strokeStyle;
  ctx.beginPath();
  ctx.moveTo(a.x2, a.y2);
  ctx.lineTo(a.x2 - headLength * Math.cos(angle - Math.PI / 6), a.y2 - headLength * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(a.x2 - headLength * Math.cos(angle + Math.PI / 6), a.y2 - headLength * Math.sin(angle + Math.PI / 6));
  ctx.fill();

  // Si está seleccionado, dibujar un pequeño círculo en el origen para indicar agarradera
  if (isSelected) {
    ctx.fillStyle = "var(--color-warning)";
    ctx.beginPath();
    ctx.arc(a.x1, a.y1, 4, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(a.x2, a.y2, 4, 0, 2 * Math.PI);
    ctx.fill();
  }
}

// Dibuja de forma estática en cualquier canvas táctico de la ficha
function drawBoardStatic(canvas, elements) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  
  ctx.clearRect(0, 0, w, h);
  drawTacticalField(ctx, w, h);
  renderBoardElements(ctx, elements || [], w, h);
}

// Genera elementos predeterminados de la pizarra según la posición y categoría si no tiene croquis
function generateDefaultGraphics(position, category, aspect) {
  const elements = [];
  
  // Normalizar aspectName para evitar desajustes por acentos
  const normalizedAspect = aspect.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // ==================== PORTERO ====================
  if (position === "Portero") {
    if (normalizedAspect.includes("pies")) { // Juego de Pies
      elements.push({ id: 1, type: "player-home", x: 40, y: 150, label: "GK" });
      elements.push({ id: 2, type: "player-home", x: 120, y: 80, label: "DEC" });
      elements.push({ id: 3, type: "player-home", x: 120, y: 220, label: "MC" });
      elements.push({ id: 4, type: "cone", x: 90, y: 110 });
      elements.push({ id: 5, type: "cone", x: 90, y: 190 });
      elements.push({ id: 6, type: "ball", x: 115, y: 90 });
      elements.push({ id: 7, type: "arrow-pass", x1: 115, y1: 90, x2: 48, y2: 145 });
      elements.push({ id: 8, type: "arrow-pass", x1: 45, y1: 155, x2: 115, y2: 215 });
    } else if (normalizedAspect.includes("blocaje") || normalizedAspect.includes("desvio")) { // Blocaje y Desvíos
      elements.push({ id: 1, type: "player-home", x: 30, y: 150, label: "GK" });
      elements.push({ id: 2, type: "player-away", x: 150, y: 90, label: "DEL" });
      elements.push({ id: 3, type: "player-away", x: 180, y: 150, label: "DEL" });
      elements.push({ id: 4, type: "player-away", x: 150, y: 210, label: "DEL" });
      elements.push({ id: 5, type: "ball", x: 170, y: 150 });
      elements.push({ id: 6, type: "arrow-pass", x1: 170, y1: 150, x2: 42, y2: 150 });
      elements.push({ id: 7, type: "arrow-pass", x1: 140, y1: 95, x2: 42, y2: 145 });
    } else if (normalizedAspect.includes("aereo")) { // Juego Aéreo
      elements.push({ id: 1, type: "player-home", x: 50, y: 150, label: "GK" });
      elements.push({ id: 2, type: "player-away", x: 80, y: 140, label: "DEL" });
      elements.push({ id: 3, type: "player-home", x: 75, y: 165, label: "DEC" });
      elements.push({ id: 4, type: "ball", x: 260, y: 40 });
      elements.push({ id: 5, type: "arrow-pass", x1: 260, y1: 40, x2: 70, y2: 145 });
      elements.push({ id: 6, type: "arrow-run", x1: 50, y1: 150, x2: 68, y2: 146 });
    } else if (normalizedAspect.includes("reaccion")) { // Velocidad de Reacción
      elements.push({ id: 1, type: "player-home", x: 30, y: 150, label: "GK" });
      elements.push({ id: 2, type: "player-away", x: 110, y: 150, label: "COA" });
      elements.push({ id: 3, type: "cone", x: 60, y: 90 });
      elements.push({ id: 4, type: "cone", x: 60, y: 210 });
      elements.push({ id: 5, type: "ball", x: 100, y: 150 });
      elements.push({ id: 6, type: "arrow-pass", x1: 100, y1: 150, x2: 40, y2: 160 });
    } else if (normalizedAspect.includes("agilidad") || normalizedAspect.includes("coordinacion")) { // Agilidad y Coordinación
      elements.push({ id: 1, type: "player-home", x: 40, y: 90, label: "GK" });
      elements.push({ id: 2, type: "cone", x: 60, y: 110 });
      elements.push({ id: 3, type: "cone", x: 80, y: 130 });
      elements.push({ id: 4, type: "cone", x: 100, y: 150 });
      elements.push({ id: 5, type: "ball", x: 150, y: 180 });
      elements.push({ id: 6, type: "arrow-run", x1: 40, y1: 90, x2: 100, y2: 150 });
      elements.push({ id: 7, type: "arrow-run", x1: 100, y1: 150, x2: 145, y2: 175 });
    } else if (normalizedAspect.includes("fuerza")) { // Fuerza Explosiva
      elements.push({ id: 1, type: "player-home", x: 30, y: 150, label: "GK" });
      elements.push({ id: 2, type: "cone", x: 55, y: 120 });
      elements.push({ id: 3, type: "cone", x: 55, y: 180 });
      elements.push({ id: 4, type: "ball", x: 120, y: 150 });
      elements.push({ id: 5, type: "arrow-run", x1: 30, y1: 150, x2: 110, y2: 150 });
    } else if (normalizedAspect.includes("posicion")) { // Posición
      elements.push({ id: 1, type: "player-home", x: 60, y: 140, label: "GK" });
      elements.push({ id: 2, type: "ball", x: 220, y: 90 });
      elements.push({ id: 3, type: "arrow-run", x1: 30, y1: 150, x2: 60, y2: 140 });
      elements.push({ id: 4, type: "cone", x: 10, y: 117 });
      elements.push({ id: 5, type: "cone", x: 10, y: 183 });
    } else if (normalizedAspect.includes("posesion")) { // Posesión
      elements.push({ id: 1, type: "player-home", x: 35, y: 150, label: "GK" });
      elements.push({ id: 2, type: "player-home", x: 110, y: 70, label: "DEC" });
      elements.push({ id: 3, type: "player-home", x: 110, y: 230, label: "DEC" });
      elements.push({ id: 4, type: "player-away", x: 90, y: 110, label: "DEL" });
      elements.push({ id: 5, type: "ball", x: 35, y: 140 });
      elements.push({ id: 6, type: "arrow-pass", x1: 35, y1: 140, x2: 105, y2: 225 });
    } else if (normalizedAspect.includes("percepcion")) { // Percepción
      elements.push({ id: 1, type: "player-home", x: 40, y: 150, label: "GK" });
      elements.push({ id: 2, type: "player-home", x: 140, y: 60, label: "LAT" });
      elements.push({ id: 3, type: "player-home", x: 140, y: 240, label: "DEC" });
      elements.push({ id: 4, type: "player-away", x: 110, y: 150, label: "DEL" });
      elements.push({ id: 5, type: "ball", x: 45, y: 148 });
      elements.push({ id: 6, type: "arrow-pass", x1: 45, y1: 148, x2: 135, y2: 65 });
    } else { // Presión
      elements.push({ id: 1, type: "player-home", x: 35, y: 150, label: "GK" });
      elements.push({ id: 2, type: "player-home", x: 90, y: 110, label: "DEC" });
      elements.push({ id: 3, type: "player-home", x: 90, y: 190, label: "DEC" });
      elements.push({ id: 4, type: "player-away", x: 120, y: 100, label: "DEL" });
      elements.push({ id: 5, type: "player-away", x: 120, y: 200, label: "DEL" });
    }
  }

  // ==================== CENTRAL ====================
  else if (position === "Central") {
    if (normalizedAspect.includes("salida")) { // Salida de Balón
      elements.push({ id: 1, type: "player-home", x: 120, y: 180, label: "DEC" });
      elements.push({ id: 2, type: "player-home", x: 260, y: 80, label: "MC" });
      elements.push({ id: 3, type: "player-away", x: 180, y: 150, label: "DEL" });
      elements.push({ id: 4, type: "ball", x: 125, y: 175 });
      elements.push({ id: 5, type: "arrow-pass", x1: 125, y1: 175, x2: 255, y2: 85 });
    } else if (normalizedAspect.includes("entrada") || normalizedAspect.includes("intercepcion")) { // Entrada e Intercepción
      elements.push({ id: 1, type: "player-home", x: 200, y: 150, label: "DEC" });
      elements.push({ id: 2, type: "player-away", x: 290, y: 150, label: "DEL" });
      elements.push({ id: 3, type: "ball", x: 285, y: 145 });
      elements.push({ id: 4, type: "arrow-run", x1: 200, y1: 150, x2: 275, y2: 147 });
      elements.push({ id: 5, type: "cone", x: 170, y: 80 });
      elements.push({ id: 6, type: "cone", x: 170, y: 220 });
    } else if (normalizedAspect.includes("aereo")) { // Juego Aéreo Defensivo
      elements.push({ id: 1, type: "player-home", x: 90, y: 150, label: "DEC" });
      elements.push({ id: 2, type: "player-away", x: 80, y: 140, label: "DEL" });
      elements.push({ id: 3, type: "ball", x: 200, y: 50 });
      elements.push({ id: 4, type: "arrow-pass", x1: 200, y1: 50, x2: 95, y2: 145 });
      elements.push({ id: 5, type: "arrow-pass", x1: 90, y1: 150, x2: 200, y2: 250 });
    } else if (normalizedAspect.includes("fuerza")) { // Fuerza en Duelos
      elements.push({ id: 1, type: "player-home", x: 160, y: 150, label: "DEC" });
      elements.push({ id: 2, type: "player-away", x: 175, y: 150, label: "DEL" });
      elements.push({ id: 3, type: "ball", x: 145, y: 150 });
    } else if (normalizedAspect.includes("velocidad")) { // Velocidad de Desplazamiento
      elements.push({ id: 1, type: "player-home", x: 200, y: 150, label: "DEC" });
      elements.push({ id: 2, type: "player-away", x: 230, y: 120, label: "DEL" });
      elements.push({ id: 3, type: "ball", x: 80, y: 70 });
      elements.push({ id: 4, type: "arrow-run", x1: 200, y1: 150, x2: 95, y2: 75 });
    } else if (normalizedAspect.includes("resistencia")) { // Resistencia a la Fuerza
      elements.push({ id: 1, type: "player-home", x: 240, y: 150, label: "DEC" });
      elements.push({ id: 2, type: "cone", x: 200, y: 110 });
      elements.push({ id: 3, type: "cone", x: 200, y: 190 });
      elements.push({ id: 4, type: "cone", x: 280, y: 110 });
      elements.push({ id: 5, type: "cone", x: 280, y: 190 });
    } else if (normalizedAspect.includes("posicion")) { // Posición
      elements.push({ id: 1, type: "player-home", x: 160, y: 100, label: "DEC" });
      elements.push({ id: 2, type: "player-home", x: 160, y: 200, label: "DEC" });
      elements.push({ id: 3, type: "player-away", x: 140, y: 150, label: "DEL" });
      elements.push({ id: 4, type: "cone", x: 160, y: 50 });
      elements.push({ id: 5, type: "cone", x: 160, y: 250 });
    } else if (normalizedAspect.includes("posesion")) { // Posesión
      elements.push({ id: 1, type: "player-home", x: 150, y: 230, label: "DEC" });
      elements.push({ id: 2, type: "player-away", x: 220, y: 220, label: "DEL" });
      elements.push({ id: 3, type: "ball", x: 150, y: 220 });
      elements.push({ id: 4, type: "arrow-run", x1: 150, y1: 230, x2: 200, y2: 230 });
      elements.push({ id: 5, type: "arrow-pass", x1: 200, y1: 230, x2: 320, y2: 50 });
    } else if (normalizedAspect.includes("percepcion")) { // Percepción
      elements.push({ id: 1, type: "player-home", x: 160, y: 150, label: "DEC" });
      elements.push({ id: 2, type: "player-away", x: 210, y: 150, label: "DEL" });
      elements.push({ id: 3, type: "cone", x: 130, y: 150 });
    } else { // Presión
      elements.push({ id: 1, type: "player-home", x: 140, y: 150, label: "DEC" });
      elements.push({ id: 2, type: "player-away", x: 190, y: 150, label: "DEL" });
      elements.push({ id: 3, type: "ball", x: 260, y: 150 });
      elements.push({ id: 4, type: "arrow-pass", x1: 260, y1: 150, x2: 195, y2: 150 });
      elements.push({ id: 5, type: "arrow-run", x1: 140, y1: 150, x2: 180, y2: 150 });
    }
  }

  // ==================== LATERAL ====================
  else if (position === "Lateral") {
    if (normalizedAspect.includes("conduccion") && normalizedAspect.includes("centro")) { // Conducción y Centro
      elements.push({ id: 1, type: "player-home", x: 300, y: 40, label: "LAT" });
      elements.push({ id: 2, type: "ball", x: 300, y: 30 });
      elements.push({ id: 3, type: "arrow-run", x1: 300, y1: 40, x2: 410, y2: 40 });
      elements.push({ id: 4, type: "arrow-pass", x1: 410, y1: 40, x2: 430, y2: 140 });
      elements.push({ id: 5, type: "player-home", x: 430, y: 150, label: "DEL" });
    } else if (normalizedAspect.includes("asociacion")) { // Asociación
      elements.push({ id: 1, type: "player-home", x: 220, y: 50, label: "LAT" });
      elements.push({ id: 2, type: "player-home", x: 300, y: 60, label: "EXT" });
      elements.push({ id: 3, type: "player-home", x: 260, y: 120, label: "MC" });
      elements.push({ id: 4, type: "ball", x: 220, y: 40 });
      elements.push({ id: 5, type: "arrow-pass", x1: 220, y1: 40, x2: 290, y2: 55 });
    } else if (normalizedAspect.includes("defensa") && normalizedAspect.includes("duelos")) { // Defensa de Duelos
      elements.push({ id: 1, type: "player-home", x: 180, y: 50, label: "LAT" });
      elements.push({ id: 2, type: "player-away", x: 240, y: 60, label: "EXT" });
      elements.push({ id: 3, type: "ball", x: 235, y: 55 });
      elements.push({ id: 4, type: "cone", x: 260, y: 30 });
      elements.push({ id: 5, type: "arrow-run", x1: 180, y1: 50, x2: 225, y2: 55 });
    } else if (normalizedAspect.includes("resistencia")) { // Resistencia Intermitente
      elements.push({ id: 1, type: "player-home", x: 100, y: 40, label: "LAT" });
      elements.push({ id: 2, type: "arrow-run", x1: 100, y1: 40, x2: 400, y2: 40 });
      elements.push({ id: 3, type: "arrow-run", x1: 400, y1: 40, x2: 100, y2: 45 });
      elements.push({ id: 4, type: "cone", x: 80, y: 40 });
      elements.push({ id: 5, type: "cone", x: 420, y: 40 });
    } else if (normalizedAspect.includes("aceleracion") && normalizedAspect.includes("freno")) { // Aceleración y Freno
      elements.push({ id: 1, type: "player-home", x: 200, y: 50, label: "LAT" });
      elements.push({ id: 2, type: "cone", x: 240, y: 50 });
      elements.push({ id: 3, type: "cone", x: 280, y: 80 });
      elements.push({ id: 4, type: "cone", x: 320, y: 50 });
      elements.push({ id: 5, type: "arrow-run", x1: 200, y1: 50, x2: 238, y2: 50 });
    } else if (normalizedAspect.includes("reaccion")) { // Velocidad de Reacción
      elements.push({ id: 1, type: "player-home", x: 300, y: 70, label: "LAT" });
      elements.push({ id: 2, type: "player-home", x: 340, y: 40, label: "EXT" });
      elements.push({ id: 3, type: "player-away", x: 350, y: 40, label: "LAT" });
      elements.push({ id: 4, type: "arrow-run", x1: 300, y1: 70, x2: 240, y2: 70 });
    } else if (normalizedAspect.includes("posicion")) { // Posición
      elements.push({ id: 1, type: "player-home", x: 280, y: 40, label: "LAT" });
      elements.push({ id: 2, type: "player-home", x: 320, y: 80, label: "EXT" });
      elements.push({ id: 3, type: "cone", x: 280, y: 70 });
    } else if (normalizedAspect.includes("posesion")) { // Posesión
      elements.push({ id: 1, type: "player-home", x: 240, y: 50, label: "LAT" });
      elements.push({ id: 2, type: "ball", x: 230, y: 50 });
      elements.push({ id: 3, type: "player-home", x: 180, y: 80, label: "DEC" });
      elements.push({ id: 4, type: "player-home", x: 310, y: 40, label: "EXT" });
      elements.push({ id: 5, type: "arrow-pass", x1: 240, y1: 50, x2: 190, y2: 75 });
    } else if (normalizedAspect.includes("percepcion")) { // Percepción
      elements.push({ id: 1, type: "player-home", x: 220, y: 50, label: "LAT" });
      elements.push({ id: 2, type: "player-away", x: 280, y: 40, label: "EXT" });
      elements.push({ id: 3, type: "arrow-run", x1: 280, y1: 40, x2: 200, y2: 40 });
    } else { // Presión
      elements.push({ id: 1, type: "player-home", x: 200, y: 50, label: "LAT" });
      elements.push({ id: 2, type: "player-away", x: 215, y: 45, label: "EXT" });
      elements.push({ id: 3, type: "player-home", x: 160, y: 130, label: "MC" });
    }
  }

  // ==================== MEDIOCENTRO ====================
  else if (position === "Mediocentro") {
    if (normalizedAspect.includes("control") && normalizedAspect.includes("pase")) { // Control y Pase
      elements.push({ id: 1, type: "player-home", x: 240, y: 150, label: "MC" });
      elements.push({ id: 2, type: "player-away", x: 210, y: 170, label: "DEL" });
      elements.push({ id: 3, type: "player-home", x: 200, y: 110, label: "DEC" });
      elements.push({ id: 4, type: "player-home", x: 280, y: 190, label: "DEC" });
      elements.push({ id: 5, type: "ball", x: 205, y: 115 });
      elements.push({ id: 6, type: "arrow-pass", x1: 205, y1: 115, x2: 235, y2: 145 });
    } else if (normalizedAspect.includes("giro")) { // Giro y Regate Corto
      elements.push({ id: 1, type: "player-home", x: 240, y: 150, label: "MC" });
      elements.push({ id: 2, type: "player-away", x: 235, y: 165, label: "DEL" });
      elements.push({ id: 3, type: "ball", x: 240, y: 140 });
      elements.push({ id: 4, type: "arrow-run", x1: 240, y1: 150, x2: 260, y2: 120 });
    } else if (normalizedAspect.includes("tackle") || normalizedAspect.includes("intercepcion")) { // Tackle e Intercepción
      elements.push({ id: 1, type: "player-home", x: 240, y: 150, label: "MC" });
      elements.push({ id: 2, type: "player-away", x: 290, y: 180, label: "DEC" });
      elements.push({ id: 3, type: "player-away", x: 190, y: 120, label: "MC" });
      elements.push({ id: 4, type: "ball", x: 285, y: 175 });
      elements.push({ id: 5, type: "arrow-pass", x1: 285, y1: 175, x2: 200, y2: 125 });
      elements.push({ id: 6, type: "arrow-run", x1: 240, y1: 150, x2: 235, y2: 140 });
    } else if (normalizedAspect.includes("resistencia")) { // Resistencia Aeróbica
      elements.push({ id: 1, type: "player-home", x: 240, y: 150, label: "MC" });
      elements.push({ id: 2, type: "cone", x: 140, y: 80 });
      elements.push({ id: 3, type: "cone", x: 340, y: 80 });
      elements.push({ id: 4, type: "cone", x: 340, y: 220 });
      elements.push({ id: 5, type: "cone", x: 140, y: 220 });
    } else if (normalizedAspect.includes("fuerza") || normalizedAspect.includes("core")) { // Fuerza en Core
      elements.push({ id: 1, type: "player-home", x: 240, y: 150, label: "MC" });
      elements.push({ id: 2, type: "player-away", x: 255, y: 150, label: "DEL" });
      elements.push({ id: 3, type: "ball", x: 225, y: 150 });
    } else if (normalizedAspect.includes("reaccion")) { // Reacción Cognitiva
      elements.push({ id: 1, type: "player-home", x: 240, y: 150, label: "MC" });
      elements.push({ id: 2, type: "ball", x: 245, y: 155 });
      elements.push({ id: 3, type: "arrow-pass", x1: 240, y1: 150, x2: 360, y2: 80 });
      elements.push({ id: 4, type: "player-home", x: 360, y: 70, label: "EXT" });
    } else if (normalizedAspect.includes("posicion")) { // Posición
      elements.push({ id: 1, type: "player-home", x: 210, y: 150, label: "MC" });
      elements.push({ id: 2, type: "player-home", x: 140, y: 100, label: "DEC" });
      elements.push({ id: 3, type: "player-home", x: 140, y: 200, label: "DEC" });
      elements.push({ id: 4, type: "player-away", x: 260, y: 150, label: "DEL" });
    } else if (normalizedAspect.includes("posesion")) { // Posesión
      elements.push({ id: 1, type: "player-home", x: 210, y: 150, label: "MC" });
      elements.push({ id: 2, type: "player-home", x: 140, y: 150, label: "DEC" });
      elements.push({ id: 3, type: "player-home", x: 320, y: 150, label: "DEL" });
      elements.push({ id: 4, type: "ball", x: 140, y: 145 });
      elements.push({ id: 5, type: "arrow-pass", x1: 140, y1: 145, x2: 310, y2: 148 });
      elements.push({ id: 6, type: "arrow-pass", x1: 320, y1: 150, x2: 215, y2: 150 });
    } else if (normalizedAspect.includes("percepcion")) { // Percepción
      elements.push({ id: 1, type: "player-home", x: 240, y: 150, label: "MC" });
      elements.push({ id: 2, type: "player-away", x: 200, y: 150, label: "DEL" });
      elements.push({ id: 3, type: "ball", x: 280, y: 150 });
    } else { // Presión
      elements.push({ id: 1, type: "player-home", x: 240, y: 150, label: "MC" });
      elements.push({ id: 2, type: "player-away", x: 255, y: 130, label: "MC" });
      elements.push({ id: 3, type: "ball", x: 255, y: 125 });
    }
  }

  // ==================== EXTREMO ====================
  else if (position === "Extremo") {
    if (normalizedAspect.includes("dribbling") || normalizedAspect.includes("1v1")) { // Dribbling y 1v1
      elements.push({ id: 1, type: "player-home", x: 320, y: 60, label: "EXT" });
      elements.push({ id: 2, type: "player-away", x: 360, y: 50, label: "LAT" });
      elements.push({ id: 3, type: "ball", x: 315, y: 55 });
      elements.push({ id: 4, type: "arrow-run", x1: 320, y1: 60, x2: 380, y2: 90 });
    } else if (normalizedAspect.includes("golpeo") || normalizedAspect.includes("definicion")) { // Golpeo y Definición
      elements.push({ id: 1, type: "player-home", x: 380, y: 90, label: "EXT" });
      elements.push({ id: 2, type: "ball", x: 380, y: 80 });
      elements.push({ id: 3, type: "arrow-pass", x1: 380, y1: 80, x2: 470, y2: 160 });
      elements.push({ id: 4, type: "player-away", x: 460, y: 150, label: "GK" });
    } else if (normalizedAspect.includes("centro")) { // Centro en Carrera
      elements.push({ id: 1, type: "player-home", x: 420, y: 40, label: "EXT" });
      elements.push({ id: 2, type: "ball", x: 420, y: 30 });
      elements.push({ id: 3, type: "arrow-pass", x1: 420, y1: 30, x2: 440, y2: 130 });
      elements.push({ id: 4, type: "player-home", x: 440, y: 140, label: "DEL" });
    } else if (normalizedAspect.includes("aceleracion")) { // Velocidad de Aceleración
      elements.push({ id: 1, type: "player-home", x: 280, y: 40, label: "EXT" });
      elements.push({ id: 2, type: "cone", x: 300, y: 40 });
      elements.push({ id: 3, type: "cone", x: 340, y: 40 });
      elements.push({ id: 4, type: "arrow-run", x1: 280, y1: 40, x2: 380, y2: 40 });
    } else if (normalizedAspect.includes("sostenida")) { // Velocidad Sostenida
      elements.push({ id: 1, type: "player-home", x: 200, y: 40, label: "EXT" });
      elements.push({ id: 2, type: "arrow-run", x1: 200, y1: 40, x2: 420, y2: 40 });
      elements.push({ id: 3, type: "cone", x: 430, y: 40 });
    } else if (normalizedAspect.includes("apoyos")) { // Agilidad de Apoyos
      elements.push({ id: 1, type: "player-home", x: 220, y: 60, label: "EXT" });
      elements.push({ id: 2, type: "cone", x: 250, y: 50 });
      elements.push({ id: 3, type: "cone", x: 270, y: 70 });
      elements.push({ id: 4, type: "cone", x: 290, y: 50 });
      elements.push({ id: 5, type: "arrow-run", x1: 220, y1: 60, x2: 320, y2: 60 });
    } else if (normalizedAspect.includes("posicion")) { // Posición
      elements.push({ id: 1, type: "player-home", x: 340, y: 35, label: "EXT" });
      elements.push({ id: 2, type: "player-home", x: 260, y: 50, label: "LAT" });
      elements.push({ id: 3, type: "cone", x: 340, y: 80 });
    } else if (normalizedAspect.includes("posesion")) { // Posesión
      elements.push({ id: 1, type: "player-home", x: 340, y: 50, label: "EXT" });
      elements.push({ id: 2, type: "player-away", x: 360, y: 60, label: "LAT" });
      elements.push({ id: 3, type: "player-home", x: 280, y: 90, label: "MC" });
      elements.push({ id: 4, type: "ball", x: 340, y: 40 });
      elements.push({ id: 5, type: "arrow-pass", x1: 340, y1: 40, x2: 285, y2: 85 });
    } else if (normalizedAspect.includes("percepcion")) { // Percepción
      elements.push({ id: 1, type: "player-home", x: 280, y: 50, label: "EXT" });
      elements.push({ id: 2, type: "player-home", x: 220, y: 110, label: "MC" });
      elements.push({ id: 3, type: "ball", x: 220, y: 100 });
      elements.push({ id: 4, type: "arrow-run", x1: 280, y1: 50, x2: 360, y2: 50 });
    } else { // Presión
      elements.push({ id: 1, type: "player-home", x: 300, y: 60, label: "EXT" });
      elements.push({ id: 2, type: "arrow-run", x1: 300, y1: 60, x2: 220, y2: 80 });
      elements.push({ id: 3, type: "player-home", x: 200, y: 90, label: "MC" });
    }
  }

  // ==================== DELANTERO ====================
  else {
    if (normalizedAspect.includes("finalizacion")) { // Finalización
      elements.push({ id: 1, type: "player-home", x: 430, y: 150, label: "DEL" });
      elements.push({ id: 2, type: "player-away", x: 460, y: 150, label: "GK" });
      elements.push({ id: 3, type: "ball", x: 380, y: 40 });
      elements.push({ id: 4, type: "arrow-pass", x1: 380, y1: 40, x2: 425, y2: 145 });
      elements.push({ id: 5, type: "arrow-pass", x1: 430, y1: 150, x2: 465, y2: 145 });
    } else if (normalizedAspect.includes("espaldas")) { // Juego de Espaldas
      elements.push({ id: 1, type: "player-home", x: 400, y: 150, label: "DEL" });
      elements.push({ id: 2, type: "player-away", x: 430, y: 150, label: "DEC" });
      elements.push({ id: 3, type: "player-home", x: 310, y: 110, label: "MC" });
      elements.push({ id: 4, type: "ball", x: 400, y: 140 });
      elements.push({ id: 5, type: "arrow-pass", x1: 400, y1: 140, x2: 315, y2: 112 });
    } else if (normalizedAspect.includes("aereo")) { // Juego Aéreo Ofensivo
      elements.push({ id: 1, type: "player-home", x: 430, y: 130, label: "DEL" });
      elements.push({ id: 2, type: "player-away", x: 430, y: 160, label: "DEC" });
      elements.push({ id: 3, type: "ball", x: 360, y: 260 });
      elements.push({ id: 4, type: "arrow-pass", x1: 360, y1: 260, x2: 425, y2: 135 });
      elements.push({ id: 5, type: "arrow-run", x1: 410, y1: 130, x2: 428, y2: 130 });
    } else if (normalizedAspect.includes("fuerza")) { // Fuerza de Choque
      elements.push({ id: 1, type: "player-home", x: 410, y: 150, label: "DEL" });
      elements.push({ id: 2, type: "player-away", x: 430, y: 150, label: "DEC" });
      elements.push({ id: 3, type: "ball", x: 390, y: 150 });
    } else if (normalizedAspect.includes("potencia")) { // Potencia Corta
      elements.push({ id: 1, type: "player-home", x: 390, y: 150, label: "DEL" });
      elements.push({ id: 2, type: "player-away", x: 400, y: 170, label: "DEC" });
      elements.push({ id: 3, type: "ball", x: 440, y: 130 });
      elements.push({ id: 4, type: "arrow-run", x1: 390, y1: 150, x2: 435, y2: 132 });
    } else if (normalizedAspect.includes("salto")) { // Salto Vertical
      elements.push({ id: 1, type: "player-home", x: 420, y: 150, label: "DEL" });
      elements.push({ id: 2, type: "cone", x: 420, y: 130 });
      elements.push({ id: 3, type: "cone", x: 420, y: 170 });
    } else if (normalizedAspect.includes("posicion")) { // Posición
      elements.push({ id: 1, type: "player-home", x: 420, y: 150, label: "DEL" });
      elements.push({ id: 2, type: "player-away", x: 420, y: 110, label: "DEC" });
      elements.push({ id: 3, type: "player-away", x: 420, y: 190, label: "DEC" });
    } else if (normalizedAspect.includes("posesion")) { // Posesión
      elements.push({ id: 1, type: "player-home", x: 340, y: 150, label: "DEL" });
      elements.push({ id: 2, type: "player-home", x: 260, y: 150, label: "MC" });
      elements.push({ id: 3, type: "ball", x: 260, y: 140 });
      elements.push({ id: 4, type: "arrow-pass", x1: 260, y1: 140, x2: 330, y2: 148 });
    } else if (normalizedAspect.includes("percepcion")) { // Percepción
      elements.push({ id: 1, type: "player-home", x: 380, y: 150, label: "DEL" });
      elements.push({ id: 2, type: "player-home", x: 280, y: 150, label: "MC" });
      elements.push({ id: 3, type: "ball", x: 280, y: 140 });
      elements.push({ id: 4, type: "arrow-run", x1: 380, y1: 150, x2: 440, y2: 120 });
    } else { // Presión
      elements.push({ id: 1, type: "player-home", x: 350, y: 150, label: "DEL" });
      elements.push({ id: 2, type: "player-away", x: 410, y: 110, label: "DEC" });
      elements.push({ id: 3, type: "ball", x: 410, y: 120 });
      elements.push({ id: 4, type: "arrow-run", x1: 350, y1: 150, x2: 395, y2: 125 });
    }
  }

  return elements;
}

// Inicializa el editor táctico (arrastrar, dibujar, botones)
function setupTacticalBoardEditor() {
  const canvas = document.getElementById("boardEditorCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // Botones de herramientas
  const toolButtons = document.querySelectorAll(".board-toolbar .tool-btn[data-tool]");
  toolButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      toolButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      editorBoardState.activeTool = btn.getAttribute("data-tool");
      
      // Deseleccionar elemento activo si cambiamos de herramienta
      if (editorBoardState.activeTool !== "select") {
        editorBoardState.selectedElementId = null;
        document.getElementById("btnDeleteSelectedElement").disabled = true;
      }
      redrawEditorBoard();
    });
  });

  // Botón Borrar seleccionado
  const btnDelete = document.getElementById("btnDeleteSelectedElement");
  btnDelete.addEventListener("click", () => {
    if (editorBoardState.selectedElementId !== null) {
      editorBoardState.elements = editorBoardState.elements.filter(el => el.id !== editorBoardState.selectedElementId);
      editorBoardState.selectedElementId = null;
      btnDelete.disabled = true;
      redrawEditorBoard();
    }
  });

  // Botón Limpiar pizarra
  const btnClear = document.getElementById("btnClearBoard");
  btnClear.addEventListener("click", () => {
    if (confirm("¿Seguro que quieres limpiar todo el croquis táctico?")) {
      editorBoardState.elements = [];
      editorBoardState.selectedElementId = null;
      btnDelete.disabled = true;
      redrawEditorBoard();
    }
  });

  // Eventos de ratón / táctiles en el canvas
  canvas.addEventListener("mousedown", handleBoardMouseDown);
  canvas.addEventListener("mousemove", handleBoardMouseMove);
  canvas.addEventListener("mouseup", handleBoardMouseUp);

  // Funciones auxiliares para redibujar
  function redrawEditorBoard() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawTacticalField(ctx, canvas.width, canvas.height);
    
    // Crear vista previa de flecha si se está dibujando
    let preview = null;
    if (editorBoardState.isDrawingArrow && editorBoardState.arrowStart && editorBoardState.arrowEnd) {
      preview = {
        type: editorBoardState.activeTool,
        x1: editorBoardState.arrowStart.x,
        y1: editorBoardState.arrowStart.y,
        x2: editorBoardState.arrowEnd.x,
        y2: editorBoardState.arrowEnd.y
      };
    }

    renderBoardElements(
      ctx, 
      editorBoardState.elements, 
      canvas.width, 
      canvas.height, 
      editorBoardState.selectedElementId,
      preview
    );
  }

  // Obtener coordenadas relativas en el canvas
  function getMouseCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  }

  // Mousedown
  function handleBoardMouseDown(e) {
    const coords = getMouseCoords(e);
    const tool = editorBoardState.activeTool;

    if (tool === "select") {
      // Buscar si hicimos clic en algún elemento físico (Priorizando jugadores/conos/balones frente a flechas)
      const clickedObject = findObjectAtCoords(coords.x, coords.y);
      if (clickedObject) {
        editorBoardState.selectedElementId = clickedObject.id;
        editorBoardState.draggedElementId = clickedObject.id;
        editorBoardState.dragOffset = {
          x: coords.x - clickedObject.x,
          y: coords.y - clickedObject.y
        };
        btnDelete.disabled = false;
        redrawEditorBoard();
        return;
      }

      // Si no es un objeto, buscar si es un punto de una flecha
      const clickedArrow = findArrowAtCoords(coords.x, coords.y);
      if (clickedArrow) {
        editorBoardState.selectedElementId = clickedArrow.id;
        btnDelete.disabled = false;
        redrawEditorBoard();
        return;
      }

      // Clic en el vacío deselecciona
      editorBoardState.selectedElementId = null;
      btnDelete.disabled = true;
      redrawEditorBoard();
    } else if (tool === "arrow-run" || tool === "arrow-pass") {
      // Iniciar el dibujo de una flecha
      editorBoardState.isDrawingArrow = true;
      editorBoardState.arrowStart = coords;
      editorBoardState.arrowEnd = coords;
    } else {
      // Añadir un nuevo elemento (Ficha, Cono, Balón)
      let label = "";
      if (tool === "player-home") {
        label = prompt("Número o letra para la ficha:", "1");
        if (label === null) return; // Cancelar
      } else if (tool === "player-away") {
        label = prompt("Rol o número rival:", "A");
        if (label === null) return; // Cancelar
      }

      const newEl = {
        id: Date.now(),
        type: tool,
        x: coords.x,
        y: coords.y,
        label: label.substring(0, 3) // Máximo 3 caracteres
      };

      editorBoardState.elements.push(newEl);
      redrawEditorBoard();
    }
  }

  // Mousemove
  function handleBoardMouseMove(e) {
    const coords = getMouseCoords(e);

    if (editorBoardState.draggedElementId !== null) {
      // Arrastrar objeto
      const el = editorBoardState.elements.find(el => el.id === editorBoardState.draggedElementId);
      if (el) {
        el.x = coords.x - editorBoardState.dragOffset.x;
        el.y = coords.y - editorBoardState.dragOffset.y;
        redrawEditorBoard();
      }
    } else if (editorBoardState.isDrawingArrow) {
      // Vista previa de flecha en dibujo
      editorBoardState.arrowEnd = coords;
      redrawEditorBoard();
    }
  }

  // Mouseup
  function handleBoardMouseUp(e) {
    if (editorBoardState.draggedElementId !== null) {
      editorBoardState.draggedElementId = null;
    } else if (editorBoardState.isDrawingArrow) {
      editorBoardState.isDrawingArrow = false;
      const dist = Math.hypot(editorBoardState.arrowEnd.x - editorBoardState.arrowStart.x, editorBoardState.arrowEnd.y - editorBoardState.arrowStart.y);
      
      // Solo creamos la flecha si tiene una longitud mínima para evitar clics vacíos
      if (dist > 10) {
        const newArrow = {
          id: Date.now(),
          type: editorBoardState.activeTool,
          x1: editorBoardState.arrowStart.x,
          y1: editorBoardState.arrowStart.y,
          x2: editorBoardState.arrowEnd.x,
          y2: editorBoardState.arrowEnd.y
        };
        editorBoardState.elements.push(newArrow);
      }
      
      editorBoardState.arrowStart = null;
      editorBoardState.arrowEnd = null;
      redrawEditorBoard();
    }
  }

  // Buscar objeto redondo en coordenadas
  function findObjectAtCoords(x, y) {
    // Buscar en orden inverso para agarrar el de arriba si están superpuestos
    for (let i = editorBoardState.elements.length - 1; i >= 0; i--) {
      const el = editorBoardState.elements[i];
      if (el.type === "player-home" || el.type === "player-away" || el.type === "cone" || el.type === "ball") {
        const radius = el.type === "ball" ? 8 : 13;
        const dist = Math.hypot(x - el.x, y - el.y);
        if (dist <= radius) {
          return el;
        }
      }
    }
    return null;
  }

  // Buscar flecha en coordenadas (colisión de línea simplificada)
  function findArrowAtCoords(x, y) {
    for (let i = editorBoardState.elements.length - 1; i >= 0; i--) {
      const el = editorBoardState.elements[i];
      if (el.type === "arrow-run" || el.type === "arrow-pass") {
        // Distancia del punto a la recta (segmento)
        const d = distToSegment({ x, y }, { x: el.x1, y: el.y1 }, { x: el.x2, y: el.y2 });
        if (d <= 8) {
          return el;
        }
      }
    }
    return null;
  }

  // Distancia matemática de punto a segmento
  function distToSegment(p, v, w) {
    const l2 = Math.pow(v.x - w.x, 2) + Math.pow(v.y - w.y, 2);
    if (l2 === 0) return Math.hypot(p.x - v.x, p.y - v.y);
    let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(p.x - (v.x + t * (w.x - v.x)), p.y - (v.y + t * (w.y - v.y)));
  }

  // Exponer redibujado de forma interna para cuando abramos el modal
  canvas.redraw = redrawEditorBoard;
}

// Inicializa las funciones del modal
function openTaskModal(position, aspect) {
  state.editingTaskPosition = position;
  state.editingTaskAspect = aspect;

  // Actualizar el título/aspecto en el modal
  DOM.inputTaskAspect.value = `${aspect} (${position})`;

  // Buscar si ya existe una tarea personalizada o por defecto
  const overrideKey = `${position}::${aspect}`;
  const userOverride = state.userTasksOverride[overrideKey];
  const defaultTask = (TASKS_BY_CRITERION[position] || {})[aspect];

  const task = userOverride || defaultTask;

  if (task) {
    DOM.inputTaskName.value = task.taskName || "";
    DOM.inputTaskCategory.value = task.category || "technical";
    DOM.inputTaskDuration.value = task.duration || "";
    DOM.inputTaskVolume.value = task.volume || "";
    DOM.inputTaskMethodology.value = task.methodology || "";
    DOM.inputTaskCoachFocus.value = task.coachFocus || "";
    
    // Cargar gráficos de la pizarra táctica si existen en el objeto
    editorBoardState.elements = task.graphics ? JSON.parse(JSON.stringify(task.graphics)) : [];
  } else {
    // Si es un aspecto personalizado sin tarea
    DOM.inputTaskName.value = "";
    DOM.inputTaskCategory.value = "technical";
    DOM.inputTaskDuration.value = "10-15 min";
    DOM.inputTaskVolume.value = "3 series x 5 repeticiones";
    DOM.inputTaskMethodology.value = "";
    DOM.inputTaskCoachFocus.value = "";
    editorBoardState.elements = [];
  }

  // Limpiar selecciones del editor
  editorBoardState.selectedElementId = null;
  editorBoardState.activeTool = "select";
  
  // Sincronizar botones de barra de herramientas en UI
  document.querySelectorAll(".board-toolbar .tool-btn").forEach(b => {
    b.classList.remove("active");
    if (b.getAttribute("data-tool") === "select") b.classList.add("active");
  });
  document.getElementById("btnDeleteSelectedElement").disabled = true;

  // Mostrar el modal
  DOM.taskModal.classList.add("active");
  DOM.inputTaskName.focus();

  // Redibujar el canvas del editor
  const canvas = document.getElementById("boardEditorCanvas");
  if (canvas && typeof canvas.redraw === "function") {
    // Pequeño timeout por si el modal se está abriendo
    setTimeout(() => {
      canvas.redraw();
    }, 50);
  }
}

function closeTaskModal() {
  DOM.taskModal.classList.remove("active");
  state.editingTaskPosition = "";
  state.editingTaskAspect = "";
  editorBoardState.elements = [];
}

function saveTaskModalChange() {
  const taskName = DOM.inputTaskName.value.trim();
  const category = DOM.inputTaskCategory.value;
  const duration = DOM.inputTaskDuration.value.trim();
  const volume = DOM.inputTaskVolume.value.trim();
  const methodology = DOM.inputTaskMethodology.value.trim();
  const coachFocus = DOM.inputTaskCoachFocus.value.trim();

  if (!taskName) {
    alert("Por favor, introduce el nombre del ejercicio.");
    return;
  }

  const overrideKey = `${state.editingTaskPosition}::${state.editingTaskAspect}`;

  // Guardar la tarea modificada en el estado incluyendo el croquis de la pizarra
  state.userTasksOverride[overrideKey] = {
    taskName,
    category,
    duration: duration || "10-15 min",
    volume: volume || "A definir",
    methodology: methodology || "Realizar ejercicios específicos en base a las instrucciones del entrenador.",
    coachFocus: coachFocus || "Corregir posicionamiento corporal y velocidad gestual.",
    graphics: JSON.parse(JSON.stringify(editorBoardState.elements)) // Serializar croquis
  };

  // Guardar en LocalStorage
  saveUserTasksOverrideToStorage();

  // Cerrar y refrescar UI
  closeTaskModal();
  renderApp();
}


// ==========================================================================
// REGISTRO DE JUGADORES (CRUD & MODALES)
// ==========================================================================
function openAddPlayerModal() {
  DOM.inputPlayerName.value = "";
  DOM.inputPlayerNumber.value = "1";
  DOM.inputPlayerPosition.selectedIndex = 0;
  DOM.playerModal.classList.add("active");
  DOM.inputPlayerName.focus();
}

function closeAddPlayerModal() {
  DOM.playerModal.classList.remove("active");
}

function saveNewPlayer() {
  const name = DOM.inputPlayerName.value.trim();
  const position = DOM.inputPlayerPosition.value;
  const number = DOM.inputPlayerNumber.value;
  
  if (!name) {
    alert("Por favor, introduce el nombre del jugador.");
    return;
  }
  
  const newPlayer = {
    id: "p_" + Date.now(),
    name: name,
    position: position,
    number: number,
    physicalLoad: 3, // Por defecto al medio
    enhance: [],
    improve: []
  };
  
  state.players.push(newPlayer);
  savePlayersToStorage();
  
  state.selectedPlayerId = newPlayer.id;
  closeAddPlayerModal();
  renderApp();
}



// Eliminar jugador actual
function deleteCurrentPlayer() {
  if (!state.selectedPlayerId) return;
  const player = state.players.find(p => p.id === state.selectedPlayerId);
  if (!player) return;
  
  const confirmDelete = confirm(`¿Estás seguro de que quieres eliminar a ${player.name} de la plantilla?`);
  if (!confirmDelete) return;
  
  state.players = state.players.filter(p => p.id !== state.selectedPlayerId);
  savePlayersToStorage();
  
  // Cambiar selección al siguiente jugador o vaciar
  if (state.players.length > 0) {
    state.selectedPlayerId = state.players[0].id;
  } else {
    state.selectedPlayerId = "";
  }
  
  renderApp();
}

// ==========================================================================
// MODAL DE ASPECTOS (A MEJORAR Y POTENCIAR)
// ==========================================================================
function openTagsModal(type) {
  state.activeManagingAspectType = type;
  const player = state.players.find(p => p.id === state.selectedPlayerId);
  const position = player ? player.position : "";

  if (type === "enhance") {
    DOM.tagsModalTitle.textContent = "Virtudes a Potenciar";
  } else {
    DOM.tagsModalTitle.textContent = "Aspectos a Mejorar";
  }

  // Actualizar descripción dinámica con la posición
  const dialogDesc = DOM.tagsModal.querySelector(".dialog-desc");
  if (dialogDesc && position) {
    if (type === "improve") {
      dialogDesc.textContent = `Criterios del perfil de ${position} según nuestro Modelo de Juego. Marca los aspectos en los que el jugador debe trabajar.`;
    } else {
      dialogDesc.textContent = `Criterios del perfil de ${position} según nuestro Modelo de Juego. Marca los aspectos que el jugador tiene como fortaleza.`;
    }
  }
  
  DOM.inputCustomAspect.value = "";
  renderTagsCheckboxList();
  DOM.tagsModal.classList.add("active");
}


function closeTagsModal() {
  DOM.tagsModal.classList.remove("active");
}

// Helper: obtiene la categoría de un aspecto dado el nombre y la posición del jugador
function getAspectCategory(aspectName, position) {
  const criteria = POSITION_EVALUATION_CRITERIA[position];
  if (!criteria) return null;
  if (criteria.physical && criteria.physical.some(i => i.name === aspectName)) return "physical";
  if (criteria.technical && criteria.technical.some(i => i.name === aspectName)) return "technical";
  if (criteria.tactical && criteria.tactical.some(i => i.name === aspectName)) return "tactical";
  return null;
}

// Renderiza la lista de checkboxes de virtudes o defectos, agrupados por categoría posicional
function renderTagsCheckboxList() {
  const type = state.activeManagingAspectType;
  const player = state.players.find(p => p.id === state.selectedPlayerId);
  if (!player) return;
  
  const playerSelectedAspects = player[type] || [];
  const customList = state.customAspects[type];
  const criteria = POSITION_EVALUATION_CRITERIA[player.position];
  
  DOM.tagsCheckboxList.innerHTML = "";

  // ── Grupos posicionales ──
  const categoryDefs = [
    { key: "physical",  icon: "🏃", label: "Físico",   cssClass: "cat-physical" },
    { key: "technical", icon: "⚽", label: "Técnico",  cssClass: "cat-technical" },
    { key: "tactical",  icon: "🧠", label: "Táctico (Modelo 4P)", cssClass: "cat-tactical" }
  ];

  if (criteria) {
    categoryDefs.forEach(cat => {
      const items = criteria[cat.key] || [];
      if (items.length === 0) return;

      // Encabezado de categoría
      const header = document.createElement("div");
      header.className = `tags-category-header ${cat.cssClass}`;
      header.innerHTML = `<span class="cat-icon">${cat.icon}</span><span>${cat.label}</span>`;
      DOM.tagsCheckboxList.appendChild(header);

      items.forEach(item => {
        const label = document.createElement("label");
        label.className = `checkbox-item checkbox-cat-${cat.key}`;

        const input = document.createElement("input");
        input.type = "checkbox";
        input.value = item.name;
        input.dataset.category = cat.key;

        if (playerSelectedAspects.includes(item.name)) {
          input.checked = true;
        }

        const nameSpan = document.createElement("span");
        nameSpan.className = "checkbox-item-name";
        nameSpan.textContent = item.name;

        label.appendChild(input);
        label.appendChild(nameSpan);
        DOM.tagsCheckboxList.appendChild(label);

        // Descripción debajo de cada criterio
        const descRow = document.createElement("div");
        descRow.className = `checkbox-desc-row checkbox-desc-${cat.key}`;
        descRow.textContent = item.desc;
        DOM.tagsCheckboxList.appendChild(descRow);
      });
    });
  }

  // ── Aspectos personalizados ──
  if (customList && customList.length > 0) {
    const customHeader = document.createElement("div");
    customHeader.className = "tags-category-header cat-custom";
    customHeader.innerHTML = `<span class="cat-icon">✏️</span><span>Personalizados</span>`;
    DOM.tagsCheckboxList.appendChild(customHeader);

    customList.forEach(aspectName => {
      const label = document.createElement("label");
      label.className = "checkbox-item";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = aspectName;
      input.dataset.category = "custom";

      if (playerSelectedAspects.includes(aspectName)) {
        input.checked = true;
      }

      label.appendChild(input);
      label.appendChild(document.createTextNode(aspectName));
      DOM.tagsCheckboxList.appendChild(label);
    });
  }
}

// Añadir un aspecto personalizado a la lista temporal/local de este tipo
function addCustomAspect() {
  const text = DOM.inputCustomAspect.value.trim();
  if (!text) return;
  
  const type = state.activeManagingAspectType;
  
  // Comprobar que no exista duplicado en lista por defecto ni personalizada
  const defaultList = DEFAULT_ASPECTS[type];
  const customList = state.customAspects[type];
  
  if (defaultList.includes(text) || customList.includes(text)) {
    alert("Este aspecto ya existe en la lista.");
    return;
  }
  
  state.customAspects[type].push(text);
  saveCustomAspectsToStorage();
  
  DOM.inputCustomAspect.value = "";
  renderTagsCheckboxList(); // Recargar lista con el nuevo item marcado
}

// Aplicar los checkboxes seleccionados en el modal al jugador actual
function applySelectedTags() {
  const type = state.activeManagingAspectType;
  const player = state.players.find(p => p.id === state.selectedPlayerId);
  if (!player) return;
  
  const checkedAspects = [];
  DOM.tagsCheckboxList.querySelectorAll("input[type='checkbox']").forEach(input => {
    if (input.checked) {
      checkedAspects.push(input.value);
    }
  });
  
  // Actualizar lista en el jugador
  player[type] = checkedAspects;
  savePlayersToStorage();
  
  closeTagsModal();
  renderApp();
}

// Renderizar el formulario y panel de evaluación
function renderPlayerEvaluation() {
  if (!state.selectedPlayerId) return;
  const player = state.players.find(p => p.id === state.selectedPlayerId);
  if (!player) return;

  DOM.evalPlayerNameTitle.textContent = player.name;
  DOM.evalPlayerPositionTitle.textContent = player.position;

  // Asegurar que el objeto de evaluaciones exista
  if (!player.evaluations) {
    player.evaluations = {};
  }

  const criteria = POSITION_EVALUATION_CRITERIA[player.position];
  if (!criteria) {
    DOM.evalCriteriaContainer.innerHTML = "<p>Posición no configurada en criterios de evaluación.</p>";
    return;
  }

  DOM.evalCriteriaContainer.innerHTML = "";

  // Helper para añadir sliders por categoría
  const addCategory = (title, items, keyType) => {
    const catHeader = document.createElement("h3");
    catHeader.className = "section-subtitle eval-category";
    catHeader.textContent = title;
    DOM.evalCriteriaContainer.appendChild(catHeader);

    items.forEach(item => {
      const currentScore = player.evaluations[item.name] !== undefined ? player.evaluations[item.name] : 3;
      
      const group = document.createElement("div");
      group.className = "eval-slider-group";
      group.innerHTML = `
        <div class="eval-slider-header">
          <label for="eval_${item.name.replace(/\s+/g, '')}">${item.name}</label>
          <span class="eval-val-badge" id="val_${item.name.replace(/\s+/g, '')}">${currentScore}/5</span>
        </div>
        <input type="range" id="eval_${item.name.replace(/\s+/g, '')}" min="1" max="5" value="${currentScore}" step="1" data-criterion="${item.name}" data-type="${keyType}">
        <div class="eval-slider-desc">${item.desc}</div>
      `;
      
      DOM.evalCriteriaContainer.appendChild(group);

      // Event listener en tiempo real para actualizar promedios y etiquetas
      const slider = group.querySelector("input[type='range']");
      slider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value);
        group.querySelector(".eval-val-badge").textContent = `${val}/5`;
        
        // Guardar en el objeto del jugador
        player.evaluations[item.name] = val;
        
        // Sincronizar automáticamente fortalezas y debilidades en tiempo real
        syncPlayerGoalsFromEvaluations(player);
        
        // Recalcular promedios en vivo
        calculateEvaluationStats(player);
      });
    });
  };

  addCategory("Técnico", criteria.technical, "technical");
  addCategory("Físico", criteria.physical, "physical");
  addCategory("Táctico (Modelo 4P)", criteria.tactical, "tactical");

  // Calcular inicialmente
  calculateEvaluationStats(player);
}

// Calcular notas promedios y recomendación
function calculateEvaluationStats(player) {
  const criteria = POSITION_EVALUATION_CRITERIA[player.position];
  if (!criteria) return;

  let sumTech = 0, countTech = 0;
  let sumPhys = 0, countPhys = 0;
  let sumTact = 0, countTact = 0;
  let minScore = 6;
  let weakestAspect = "";

  // Técnico
  criteria.technical.forEach(item => {
    const s = player.evaluations[item.name] !== undefined ? player.evaluations[item.name] : 3;
    sumTech += s;
    countTech++;
    if (s < minScore) { minScore = s; weakestAspect = item.name; }
  });

  // Físico
  criteria.physical.forEach(item => {
    const s = player.evaluations[item.name] !== undefined ? player.evaluations[item.name] : 3;
    sumPhys += s;
    countPhys++;
    if (s < minScore) { minScore = s; weakestAspect = item.name; }
  });

  // Táctico
  criteria.tactical.forEach(item => {
    const s = player.evaluations[item.name] !== undefined ? player.evaluations[item.name] : 3;
    sumTact += s;
    countTact++;
    if (s < minScore) { minScore = s; weakestAspect = item.name; }
  });

  const avgTech = sumTech / countTech;
  const avgPhys = sumPhys / countPhys;
  const avgTact = sumTact / countTact;
  const overall = (avgTech + avgPhys + avgTact) / 3;

  // Actualizar en UI
  DOM.overallEvalScore.textContent = overall.toFixed(1);
  DOM.avgEvalTech.textContent = `${avgTech.toFixed(1)}/5`;
  DOM.avgEvalPhys.textContent = `${avgPhys.toFixed(1)}/5`;
  DOM.avgEvalTact.textContent = `${avgTact.toFixed(1)}/5`;

  // Ancho y clases CSS dinámicas de barra de progreso
  const setBar = (fillEl, avgVal) => {
    fillEl.style.width = `${(avgVal / 5) * 100}%`;
    fillEl.className = "bar-rating-fill"; // reset
    if (avgVal < 3.0) {
      fillEl.classList.add("low-score");
    } else if (avgVal >= 4.0) {
      fillEl.classList.add("high-score");
    } else {
      fillEl.classList.add("mid-score");
    }
  };

  setBar(DOM.fillEvalTech, avgTech);
  setBar(DOM.fillEvalPhys, avgPhys);
  setBar(DOM.fillEvalTact, avgTact);

  // Recomendación
  if (weakestAspect) {
    DOM.evalRecommendationText.innerHTML = `Basado en la evaluación, el jugador tiene margen de mejora en <strong>${weakestAspect}</strong> (nota actual: ${minScore}/5). Se sugiere establecer este punto como el <strong>Aspecto a Mejorar</strong> en su Ficha de PDI para acelerar su desarrollo.`;
  } else {
    DOM.evalRecommendationText.textContent = "Ningún aspecto débil detectado. Mantener el estímulo equilibrado.";
  }
}

// Sincronizar automáticamente las virtudes y debilidades a partir de las notas de evaluación
function syncPlayerGoalsFromEvaluations(player) {
  if (!player.enhance) player.enhance = [];
  if (!player.improve) player.improve = [];
  if (!player.evaluations) player.evaluations = {};

  const criteria = POSITION_EVALUATION_CRITERIA[player.position];
  if (criteria) {
    const positionalAspectNames = [];
    [...criteria.technical, ...criteria.physical, ...criteria.tactical].forEach(item => {
      positionalAspectNames.push(item.name);
    });

    // Conservar aspectos personalizados que no pertenecen a los criterios de evaluación de la posición
    player.enhance = player.enhance.filter(name => !positionalAspectNames.includes(name));
    player.improve = player.improve.filter(name => !positionalAspectNames.includes(name));

    // Clasificar criterios posicionales en virtudes (4-5) o debilidades (1-3)
    [...criteria.technical, ...criteria.physical, ...criteria.tactical].forEach(item => {
      const score = player.evaluations[item.name] !== undefined ? player.evaluations[item.name] : 3;
      if (score >= 4) {
        if (!player.enhance.includes(item.name)) {
          player.enhance.push(item.name);
        }
      } else {
        if (!player.improve.includes(item.name)) {
          player.improve.push(item.name);
        }
      }
    });
  }

  savePlayersToStorage();
  
  // Sincronizar UI del perfil
  renderPlayerProfile();
  
  // Regenerar el plan PDI con las nuevas virtudes y debilidades
  renderPDIPlan();
}

// Guardar en LocalStorage
function savePlayerEvaluation() {
  if (!state.selectedPlayerId) return;
  const player = state.players.find(p => p.id === state.selectedPlayerId);
  if (!player) return;

  syncPlayerGoalsFromEvaluations(player);
  
  // Feedback
  const origText = DOM.btnSaveEvaluation.innerHTML;
  DOM.btnSaveEvaluation.innerHTML = "✅ ¡Evaluación Guardada!";
  DOM.btnSaveEvaluation.disabled = true;
  
  setTimeout(() => {
    DOM.btnSaveEvaluation.innerHTML = origText;
    DOM.btnSaveEvaluation.disabled = false;
  }, 1200);
}

// POSITION_PROFILES_DATA is loaded from data/posiciones.js

// Renderiza la información del perfil posicional en la pestaña correspondiente
function renderPositionalProfile(position) {
  const data = POSITION_PROFILES_DATA[position];
  if (!data) return;

  DOM.activeProfilePositionName.textContent = `Puesto: ${position}`;
  DOM.activeProfilePositionBadge.textContent = data.badge;
  DOM.activeProfilePositionQuote.textContent = `"${data.quote}"`;

  // Renderizar listas
  const buildList = (listEl, items) => {
    listEl.innerHTML = "";
    items.forEach(text => {
      const li = document.createElement("li");
      li.style.position = "relative";
      li.style.paddingLeft = "16px";
      li.innerHTML = `<span style="position: absolute; left: 0; color: var(--color-gold);">•</span>${text}`;
      listEl.appendChild(li);
    });
  };

  buildList(DOM.activeProfileTechList, data.technical);
  buildList(DOM.activeProfilePhysList, data.physical);
  buildList(DOM.activeProfileTactList, data.tactical);
}

// Renderizar dinámicamente los principios del modelo de juego por fase seleccionada
function renderGameModelPrinciples() {
  if (typeof GAME_MODEL_DATA === "undefined") {
    console.error("GAME_MODEL_DATA no está definido.");
    return;
  }
  
  const phaseId = state.activeGameModelPhase || 1;
  const phaseData = GAME_MODEL_DATA.find(p => p.id === phaseId);
  if (!phaseData) return;

  // Renderizar la descripción de la fase
  DOM.gameModelPhaseDesc.innerHTML = `
    <h3 style="margin: 0 0 6px 0; font-size: 1.1rem; font-weight: 800; text-transform: uppercase; color: var(--color-gold); font-family: var(--font-title); letter-spacing: 0.5px;">
      ${phaseData.name}
    </h3>
    <p style="margin: 0; font-size: 0.9rem; color: var(--color-text-muted); line-height: 1.5;">
      ${phaseData.description}
    </p>
  `;

  // Determinar clase de color según la fase
  let themeClass = "theme-ofensiva";
  if (phaseId === 2) themeClass = "theme-trans-ofensiva";
  else if (phaseId === 3) themeClass = "theme-defensiva";
  else if (phaseId === 4) themeClass = "theme-trans-defensiva";

  // Renderizar principios
  DOM.gamePrinciplesList.innerHTML = "";
  phaseData.principles.forEach(princ => {
    const card = document.createElement("div");
    card.className = `principle-dynamic-card ${themeClass}`;

    card.innerHTML = `
      <div class="principle-title-row" style="margin-bottom: 8px;">
        <h4 class="principle-name" style="margin: 0; font-size: 1.05rem; font-weight: 700; color: var(--color-text);">${princ.name}</h4>
      </div>
      <p class="principle-description" style="margin: 0; color: var(--color-text-muted); font-size: 0.9rem; line-height: 1.55;">${princ.description}</p>
    `;

    DOM.gamePrinciplesList.appendChild(card);
  });
}

