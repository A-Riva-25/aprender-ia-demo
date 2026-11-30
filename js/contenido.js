// Generado por scripts/fichas_a_datos.py. No editar a mano.
window.CONTENIDO = {
 "modulos": [
  {
   "id": "M1",
   "titulo": "Qué es la inteligencia artificial",
   "ilus": "grafico-lupa",
   "bajada": "Un modelo mental claro de la IA, sin mitos ni tecnicismos.",
   "mision_tras": "M1.4a",
   "lecciones": [
    "M1.1a",
    "M1.1b",
    "M1.2a",
    "M1.2b",
    "M1.3a",
    "M1.3b",
    "M1.4a",
    "M1.4b",
    "M1.5a",
    "M1.5b",
    "M1.5c"
   ],
   "mision": "M1-mision"
  },
  {
   "id": "M7.1",
   "titulo": "Que no te engañen: IA y ciberseguridad básica",
   "ilus": "faro",
   "bajada": "Phishing, deepfakes y qué hacer si algo sale mal.",
   "mision_tras": "M7.1c",
   "lecciones": [
    "M7.1a",
    "M7.1b",
    "M7.1c",
    "M7.1d"
   ],
   "mision": "M7.1-mision"
  }
 ],
 "lecciones": {
  "M1.1a": {
   "id": "M1.1a",
   "titulo": "¿Qué es un sistema de IA?",
   "explicacion": [
    {
     "t": "\"Inteligencia artificial\" es una palabra paraguas. Pasa algo parecido con \"vehículo\": nombra a la vez una bici, un ómnibus y un cohete. Un chat como ChatGPT y el programa que evalúa créditos en un banco se llaman igual, pero funcionan, se usan y fallan de maneras muy distintas. (ASO, cap. 1)"
    },
    {
     "t": "Uruguay adoptó la definición de la OCDE en su Estrategia Nacional de IA: un sistema de IA es un sistema basado en máquinas que, para objetivos explícitos o implícitos, **infiere**, a partir de los datos de entrada que recibe, cómo generar salidas como predicciones, contenidos, recomendaciones o decisiones, que pueden influir en entornos reales o virtuales. (ENIA; OCDE)"
    },
    {
     "t": "La palabra clave es **infiere**: el sistema no sigue una lista cerrada de instrucciones para cada caso, sino que saca una conclusión a partir de lo que recibe."
    },
    {
     "t": "La definición nombra cuatro tipos de salida: predicciones, contenidos, recomendaciones y decisiones."
    },
    {
     "t": "Hay sistemas más autónomos que otros, y algunos siguen cambiando después de empezar a funcionar. (ENIA; OCDE)"
    }
   ],
   "ejemplo": {
    "F": "un sistema recibe el texto de un expediente nuevo (entrada), infiere de qué tema trata y recomienda a qué oficina derivarlo (salida). La derivación cambia el camino del trámite (efecto).",
    "C": "el correo recibe un mensaje (entrada), infiere si es correo no deseado y lo manda a la carpeta de spam (salida). Ya no lo ves en tu bandeja (efecto)."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "la definición de la OCDE, adoptada por la Estrategia Nacional de IA, pone el foco en inferir. Guardar o mostrar datos lo hace cualquier programa. Fuente: ENIA, \"Definiciones\".",
     "tipo": "mc",
     "texto": "Según la definición que usa Uruguay, ¿qué hace un sistema de IA con los datos que recibe?",
     "opciones": [
      {
       "t": "Los guarda para consultarlos después.",
       "ok": false
      },
      {
       "t": "Infiere cómo generar una salida, como una predicción o una recomendación.",
       "ok": true
      },
      {
       "t": "Los muestra tal como llegaron.",
       "ok": false
      },
      {
       "t": "Los borra para proteger la privacidad.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "la definición nombra predicciones, contenidos, recomendaciones y decisiones. Ningún sistema de IA da garantías: sus salidas pueden fallar. Fuente: OCDE, sección I.",
     "tipo": "mc",
     "texto": "¿Cuál de estas NO es una de las salidas que nombra la definición?",
     "opciones": [
      {
       "t": "Predicciones.",
       "ok": false
      },
      {
       "t": "Contenidos.",
       "ok": false
      },
      {
       "t": "Recomendaciones.",
       "ok": false
      },
      {
       "t": "Garantías.",
       "ok": true
      }
     ]
    },
    {
     "flags": [],
     "expl": "los dos se llaman IA, pero funcionan, se usan y fallan de maneras distintas. Por eso conviene preguntar siempre \"¿qué tipo de IA?\". Fuente: ASO, cap. 1.",
     "tipo": "vf",
     "texto": "Verdadero o falso: un chat que escribe textos y un programa que asigna puntajes de crédito son, en el fondo, la misma tecnología.",
     "ok": false
    },
    {
     "flags": [],
     "expl": "la definición describe ese recorrido: a partir de la entrada, el sistema infiere y genera una salida que puede influir en el entorno. Fuente: ENIA.",
     "tipo": "orden",
     "texto": "Ordená las partes de un sistema de IA.",
     "items": [
      "entrada",
      "inferencia",
      "salida",
      "efecto en el entorno"
     ]
    }
   ],
   "min": 7,
   "objetivo": "decir con tus palabras qué es un sistema de IA y reconocer sus tres partes (entrada, inferencia, salida).",
   "arranque": {
    "texto": "\"IA\" se usa para hablar de un chat que escribe textos y también de un programa que decide a quién se le da un crédito. ¿Creés que funcionan igual?",
    "opciones": [
     "Sí",
     "No",
     "No sé"
    ]
   },
   "esquema": "entrada → el sistema infiere → salida (predicción / contenido / recomendación / decisión) → efecto en el mundo.",
   "mito": "\"Si se llama IA, es una sola tecnología y se puede juzgar toda junta.\" Cada tipo de IA tiene usos, límites y riesgos propios. (ASO, cap. 1)",
   "cierre": {
    "texto": "completá la frase: \"Un sistema de IA ______ a partir de los datos que recibe cómo generar una salida.\"",
    "resp": "infiere",
    "nota": ""
   }
  },
  "M1.1b": {
   "id": "M1.1b",
   "titulo": "Una historia corta de la IA",
   "explicacion": [
    {
     "t": "La idea es vieja. En 1950, Alan Turing abrió un artículo con la pregunta \"¿Pueden pensar las máquinas?\". (TUR) En 1956, John McCarthy organizó un taller en Dartmouth (Estados Unidos) que se considera el nacimiento del campo; a él se le atribuye el primer uso del término \"inteligencia artificial\". (DART; AI100)"
    },
    {
     "t": "Durante décadas se probaron \"sistemas expertos\": depósitos de conocimiento armados para áreas especializadas, como la química o el diagnóstico médico. Las promesas fueron más grandes que los resultados: a mediados de los años 80 el interés cayó y el financiamiento se cortó. Ese período se conoce como \"invierno de la IA\". (AI100)"
    },
    {
     "t": "En 2012, mejoras sorprendentes en la clasificación de imágenes dieron inicio a la era moderna del aprendizaje profundo. (PRI, notas del cap. 4) En 2017 se publicó la arquitectura *transformer*, basada en mecanismos de atención (VAS), que está en la base de los chats actuales."
    },
    {
     "t": "En noviembre de 2022 se lanzó ChatGPT. Según se informó, dos meses después tenía más de cien millones de usuarios. (ASO, cap. 1)"
    },
    {
     "t": "**En Uruguay:** en 2018 empezó a funcionar el Centro Nacional de Supercomputación (ClusterUY); en 2020 se aprobó la Estrategia de IA para el Gobierno Digital; en 2024 se lanzó el Observatorio de IA en el Estado y se aprobó la Estrategia Nacional de IA 2024–2030. (ENIA)"
    },
    {
     "t": "Hay una broma conocida: \"IA es todo lo que todavía no se logró\". Cuando algo empieza a funcionar bien, como el corrector ortográfico o el filtro de spam, deja de parecernos IA. (ASO, cap. 1)"
    }
   ],
   "ejemplo": {
    "F": "la Estrategia de IA para el Gobierno Digital (2020) ya tenía nueve principios, entre ellos transparencia, privacidad por diseño y seguridad. (ENIA)",
    "C": "desde 2022 el programa de Ceibal enseña cómo funciona la IA en primaria. En 2024 pasó a llamarse Pensamiento Computacional e Inteligencia Artificial y llegaba al 74 % del alumnado de 4.º a 6.º de escuelas públicas. (ENIA)"
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "ChatGPT salió en noviembre de 2022 y se volvió masivo en semanas. La Estrategia Nacional de IA de Uruguay es de 2024. Fuentes: ASO, cap. 1; ENIA.",
     "tipo": "mc",
     "texto": "¿Qué pasó en noviembre de 2022?",
     "opciones": [
      {
       "t": "Se fundó la OCDE.",
       "ok": false
      },
      {
       "t": "Se lanzó ChatGPT.",
       "ok": true
      },
      {
       "t": "Se inventó el corrector ortográfico.",
       "ok": false
      },
      {
       "t": "Uruguay aprobó su Estrategia Nacional de IA.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "2018, 2020 y 2024. Fuente: ENIA, \"Principales hitos\".",
     "tipo": "orden",
     "texto": "Ordená de más viejo a más nuevo.",
     "items": [
      "ClusterUY",
      "Estrategia de IA para el Gobierno Digital",
      "Estrategia Nacional de IA 2024–2030"
     ]
    },
    {
     "flags": [],
     "expl": "cuando una aplicación funciona de forma confiable, pasa a segundo plano y deja de llamarse IA. Pasó con el filtro de spam, el corrector ortográfico y el reconocimiento de voz. Fuente: ASO, cap. 1.",
     "tipo": "vf",
     "texto": "Verdadero o falso: el filtro de spam del correo es un ejemplo de IA que hoy casi nadie considera IA.",
     "ok": true
    },
    {
     "flags": [],
     "expl": "a mediados de los años 80 el interés en la IA cayó y se cortó el financiamiento. Sirve para leer con cuidado las promesas de hoy. Fuente: AI100.",
     "tipo": "mc",
     "texto": "¿Qué fue el \"invierno de la IA\"?",
     "opciones": [
      {
       "t": "Meses en que los centros de datos se apagaban por el frío.",
       "ok": false
      },
      {
       "t": "Un período de desencanto y recorte de financiamiento, después de promesas que no se cumplieron.",
       "ok": true
      },
      {
       "t": "El nombre de un modelo de lenguaje.",
       "ok": false
      }
     ]
    }
   ],
   "min": 6,
   "objetivo": "ubicar en el tiempo los hitos principales de la IA y algunos de Uruguay.",
   "arranque": {
    "texto": "¿En qué década creés que se empezó a hablar de \"inteligencia artificial\"?",
    "opciones": [
     "1950",
     "1980",
     "2000",
     "2020"
    ]
   },
   "esquema": "línea de tiempo con dos carriles (mundo y Uruguay).",
   "cierre": {
    "texto": "¿qué organismo uruguayo lideró la Estrategia Nacional de IA 2024–2030?",
    "resp": "AGESIC",
    "nota": ""
   }
  },
  "M1.2a": {
   "id": "M1.2a",
   "titulo": "Reglas o ejemplos",
   "explicacion": [
    {
     "t": "Hay dos maneras de lograr que una computadora haga una tarea. La primera es escribirle las reglas a mano: \"si pasa esto, hacé aquello\". La segunda es darle muchos ejemplos y dejar que encuentre el patrón. (ASO, cap. 1)"
    },
    {
     "t": "Aprender de ejemplos se llama **aprendizaje automático**. Es la parte de la IA que más creció, tanto que hoy casi se usa como sinónimo de IA, aunque no lo sea. (PRI, cap. 1)"
    },
    {
     "t": "**Dato:** cada ejemplo registrado, como un correo, una foto o una fila de una planilla. **Algoritmo:** la receta que usa la computadora para buscar el patrón. **Modelo:** el resultado de ese aprendizaje, una fórmula que después se aplica a casos nuevos. (PRI, cap. 1)"
    },
    {
     "t": "Entrenar un modelo es buscar, entre muchas fórmulas posibles, la que mejor describe los ejemplos. Prince lo muestra con la altura de niñas y niños según la edad: con muchos pares edad-altura, el modelo encuentra una curva que después sirve para estimar la altura a cualquier edad. (PRI, cap. 1)"
    },
    {
     "t": "Un detalle curioso: la misma regla puede ser IA o no según cómo se obtuvo. Una fórmula de precios de un seguro se considera IA si la computadora la sacó de los datos de reclamos anteriores, pero no si la escribió una persona experta, aunque las dos reglas sean idénticas. (ASO, cap. 1)"
    }
   ],
   "ejemplo": {
    "F": "un formulario que rechaza una cédula con un dígito verificador incorrecto sigue una regla: no es IA. Un sistema que estima cuánto va a demorar un trámite a partir de miles de trámites anteriores aprende de ejemplos.",
    "C": "la calculadora sigue reglas. El teclado del celular que te sugiere la próxima palabra aprendió de muchísimos textos."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "solo el filtro sacó su comportamiento de los ejemplos. Los otros siguen reglas fijas escritas por una persona. Fuente: ASO, cap. 1.",
     "tipo": "mc",
     "texto": "¿Cuál de estos sistemas aprende de ejemplos?",
     "opciones": [
      {
       "t": "Un semáforo con tiempos fijos.",
       "ok": false
      },
      {
       "t": "Un filtro que aprendió a reconocer spam a partir de miles de correos clasificados.",
       "ok": true
      },
      {
       "t": "Una planilla que suma una columna.",
       "ok": false
      },
      {
       "t": "Un formulario que exige completar el campo \"nombre\".",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "el algoritmo es el método y el modelo es lo que sale de aplicarlo a los datos. Fuente: PRI, cap. 1.",
     "tipo": "unir",
     "texto": "Uní cada término con su definición.",
     "pares": [
      [
       "dato",
       "un ejemplo registrado"
      ],
      [
       "algoritmo",
       "la receta para encontrar el patrón"
      ],
      [
       "modelo",
       "el patrón aprendido, que se aplica a casos nuevos"
      ]
     ]
    },
    {
     "flags": [],
     "expl": "el aprendizaje automático es una parte de la IA. También hay IA basada en lógica, búsqueda o reglas. Fuente: PRI, cap. 1.",
     "tipo": "vf",
     "texto": "Verdadero o falso: \"aprendizaje automático\" e \"inteligencia artificial\" significan exactamente lo mismo.",
     "ok": false
    },
    {
     "flags": [],
     "expl": "lo que suele definir la etiqueta es si el comportamiento surgió de aprender de datos. Fuente: ASO, cap. 1 (adaptado del ejemplo del seguro).",
     "tipo": "mc",
     "texto": "Una intendencia arma una fórmula para priorizar reclamos de alumbrado. En el caso A la escribe el equipo técnico; en el caso B la calcula una computadora a partir de los reclamos de los últimos cinco años. ¿Cuál se suele llamar IA?",
     "opciones": [
      {
       "t": "A.",
       "ok": false
      },
      {
       "t": "B.",
       "ok": true
      },
      {
       "t": "Las dos.",
       "ok": false
      },
      {
       "t": "Ninguna.",
       "ok": false
      }
     ]
    }
   ],
   "min": 7,
   "objetivo": "distinguir un programa de reglas de un sistema que aprende de ejemplos, y explicar qué son un dato, un algoritmo y un modelo.",
   "arranque": {
    "texto": "para que una computadora separe correos útiles del spam, ¿qué te parece mejor: escribirle todas las reglas o mostrarle miles de correos ya clasificados?",
    "opciones": []
   },
   "esquema": "dos columnas. Reglas: persona → reglas → programa → resultado. Ejemplos: datos con respuesta → algoritmo → modelo → resultado en casos nuevos.",
   "mito": "\"La IA se programa línea por línea, como cualquier software.\" En el aprendizaje automático, lo que hace el sistema sale de los datos con los que se entrenó, y por eso los datos importan tanto.",
   "cierre": {
    "texto": "¿cómo se llama aprender de ejemplos en lugar de seguir reglas escritas a mano?",
    "resp": "aprendizaje automático",
    "nota": ""
   }
  },
  "M1.2b": {
   "id": "M1.2b",
   "titulo": "Por qué la IA explotó ahora",
   "explicacion": [
    {
     "t": "Aprender de ejemplos necesita **muchos datos**. La digitalización y la web pusieron a disposición cantidades enormes de texto, imágenes y registros. Los chats actuales aprenden sobre todo de texto de la web. (ASO, cap. 1)"
    },
    {
     "t": "También necesita **mucho cómputo**. Entrenar modelos grandes exige procesadores especializados (GPU) trabajando en paralelo. Cuando salió ChatGPT, OpenAI no tenía suficiente capacidad de cómputo para atender a toda la gente que quería usarlo. (ASO, cap. 1)"
    },
    {
     "t": "Y necesita **mejores algoritmos**. Las redes neuronales profundas son modelos capaces de procesar entradas muy grandes, como imágenes, audio o textos largos, y hoy son los más potentes y prácticos. (PRI, cap. 1)"
    },
    {
     "t": "Los tres ingredientes avanzaron juntos. Si falta uno, el avance se frena."
    },
    {
     "t": "**En Uruguay:** ClusterUY tiene más de 2.240 núcleos de CPU y 100.352 núcleos de GPU, y da cómputo a proyectos de investigación en IA. (ENIA)"
    }
   ],
   "ejemplo": {
    "F": "un organismo quiere un sistema que lea expedientes. Necesita expedientes digitalizados (datos), servidores o servicios en la nube (cómputo) y un modelo adecuado (algoritmo). Sin expedientes digitales, no hay de dónde aprender.",
    "C": "tu celular reconoce caras en las fotos porque se entrenó con millones de imágenes, en computadoras muy potentes, con redes neuronales."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "datos para aprender, cómputo para procesarlos y algoritmos para encontrar los patrones. Fuentes: ASO y PRI, cap. 1.",
     "tipo": "mc",
     "texto": "¿Cuáles son los tres ingredientes de la IA actual?",
     "opciones": [
      {
       "t": "Datos, cómputo y algoritmos.",
       "ok": true
      },
      {
       "t": "Internet, celulares y redes sociales.",
       "ok": false
      },
      {
       "t": "Robots, sensores y cables.",
       "ok": false
      },
      {
       "t": "Leyes, empresas y universidades.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "funciona desde 2018 y combina miles de núcleos de CPU y GPU. Fuente: ENIA, \"Principales hitos\".",
     "tipo": "mc",
     "texto": "¿Para qué sirve ClusterUY?",
     "opciones": [
      {
       "t": "Es la red de wifi de los organismos públicos.",
       "ok": false
      },
      {
       "t": "Es un centro de supercomputación que da cómputo de alto desempeño a la investigación, incluida la IA.",
       "ok": true
      },
      {
       "t": "Es un chat del Estado uruguayo.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "un sistema que aprende de ejemplos sin ejemplos no tiene de dónde aprender. Por eso la Estrategia Nacional de IA incluye una línea entera sobre datos para la IA. Fuente: ENIA, línea 2.2.",
     "tipo": "vf",
     "texto": "Verdadero o falso: con un buen algoritmo alcanza, aunque no haya datos.",
     "ok": false
    },
    {
     "flags": [],
     "expl": "antes de pensar en el modelo, los reclamos tienen que estar en formato digital y ordenado. Se profundiza en M4.",
     "tipo": "mc",
     "texto": "Un municipio tiene todos sus reclamos en papel y quiere \"usar IA\" para clasificarlos. ¿Qué le falta primero?",
     "opciones": [
      {
       "t": "Datos digitalizados.",
       "ok": true
      },
      {
       "t": "Un logo nuevo.",
       "ok": false
      },
      {
       "t": "Más reuniones.",
       "ok": false
      }
     ]
    }
   ],
   "min": 6,
   "objetivo": "explicar los tres ingredientes que hicieron posible la IA actual: datos, cómputo y algoritmos.",
   "arranque": {
    "texto": "si las ideas de la IA tienen más de 70 años, ¿por qué el gran salto fue en la última década?",
    "opciones": []
   },
   "esquema": "tres engranajes (datos, cómputo y algoritmos) que mueven un cuarto (IA actual).",
   "cierre": {
    "texto": "nombrá los tres ingredientes sin mirar",
    "resp": "datos, cómputo, algoritmos",
    "nota": ""
   }
  },
  "M1.3a": {
   "id": "M1.3a",
   "titulo": "Las familias del aprendizaje automático",
   "explicacion": [
    {
     "t": "El aprendizaje automático se divide, a grandes rasgos, en tres familias. (PRI, cap. 1)"
    },
    {
     "t": "**Supervisado:** aprende de ejemplos con la respuesta correcta, como audios con su género musical anotado por una persona. Esas respuestas cumplen el papel de un maestro o supervisor, y de ahí el nombre. Sirve para **clasificar** (positivo o negativo, spam o no spam) o para **estimar un número** (el precio de una casa). (PRI, cap. 1)"
    },
    {
     "t": "**No supervisado:** aprende de datos sin respuestas y busca su estructura. Por ejemplo, agrupa casos parecidos. A esta familia pertenecen los **modelos generativos**, que aprenden a crear ejemplos nuevos parecidos a los que vieron. (PRI, cap. 1)"
    },
    {
     "t": "**Por refuerzo:** un agente prueba acciones y recibe recompensas. Así aprende qué le conviene hacer, como un programa que juega al ajedrez y solo sabe al final si ganó. (PRI, cap. 1)"
    },
    {
     "t": "Las **redes neuronales profundas** se usan en las tres familias. El \"aprendizaje profundo\" no es una cuarta familia: es una forma de construir los modelos. (PRI, cap. 1)"
    },
    {
     "t": "Antes del aprendizaje automático, y todavía hoy, existen los **sistemas basados en reglas**, que siguen instrucciones escritas por especialistas."
    }
   ],
   "ejemplo": {
    "F": "supervisado: clasificar reclamos por tema a partir de reclamos ya clasificados. No supervisado: descubrir grupos de barrios con necesidades parecidas. Por refuerzo: ajustar los tiempos de los semáforos según el tránsito.",
    "C": "supervisado: el filtro de spam. No supervisado: la app de fotos que junta las imágenes de la misma persona. Por refuerzo: un programa que aprende a jugar un videojuego."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "hay ejemplos con la respuesta correcta (el tema), que hacen de supervisor. Fuente: PRI, 1.1.",
     "tipo": "mc",
     "texto": "Un sistema aprende de 10.000 reclamos que un equipo ya clasificó por tema. ¿Qué tipo de aprendizaje es?",
     "opciones": [
      {
       "t": "Supervisado.",
       "ok": true
      },
      {
       "t": "No supervisado.",
       "ok": false
      },
      {
       "t": "Por refuerzo.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "sin respuestas no hay supervisión. El objetivo es describir o entender la estructura de los datos. Fuente: PRI, 1.2.",
     "tipo": "mc",
     "texto": "¿Qué tipo de aprendizaje busca estructura en datos que no tienen respuestas?",
     "opciones": [
      {
       "t": "Supervisado.",
       "ok": false
      },
      {
       "t": "No supervisado.",
       "ok": true
      },
      {
       "t": "Por refuerzo.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "recompensa, estructura sin etiquetas y ejemplos con respuesta. Fuente: PRI, cap. 1.",
     "tipo": "unir",
     "texto": "Uní cada caso con su familia.",
     "pares": [
      [
       "un programa que aprende ajedrez ganando y perdiendo partidas",
       "por refuerzo"
      ],
      [
       "un sistema que agrupa barrios parecidos sin etiquetas",
       "no supervisado"
      ],
      [
       "un modelo que estima el precio de una casa a partir de ventas anteriores",
       "supervisado"
      ]
     ]
    },
    {
     "flags": [],
     "expl": "las redes neuronales profundas son un tipo de modelo que se usa dentro de las tres familias. Fuente: PRI, cap. 1, figura 1.1.",
     "tipo": "vf",
     "texto": "Verdadero o falso: el aprendizaje profundo es una cuarta familia, separada de las otras tres.",
     "ok": false
    }
   ],
   "min": 8,
   "objetivo": "distinguir aprendizaje supervisado, no supervisado y por refuerzo, con un ejemplo de cada uno.",
   "arranque": {
    "texto": "para enseñarle a alguien a reconocer frutas, ¿le mostrás frutas con su nombre, lo dejás ordenarlas solo o lo premiás cuando acierta?",
    "opciones": []
   },
   "esquema": "árbol. IA → reglas / aprendizaje automático → supervisado, no supervisado, por refuerzo, con las redes profundas atravesando las tres.",
   "cierre": {
    "texto": "¿qué familia aprende probando acciones y recibiendo recompensas?",
    "resp": "por refuerzo",
    "nota": ""
   }
  },
  "M1.3b": {
   "id": "M1.3b",
   "titulo": "IA generativa, IA predictiva y lo que viene",
   "explicacion": [
    {
     "t": "**IA generativa:** crea contenido nuevo (texto, imágenes, audio, música o código) en segundos. Los chats y los generadores de imágenes son IA generativa. (ASO, cap. 1)"
    },
    {
     "t": "Funciona aprendiendo las estadísticas de muchísimos ejemplos y produciendo algo nuevo que se les parece. Por eso puede sonar muy convincente sin entender lo que dice. (PRI, 1.2.1)"
    },
    {
     "t": "**IA predictiva:** hace predicciones sobre el futuro para orientar decisiones de hoy. Por ejemplo, cuántos delitos habrá mañana en una zona, si una máquina va a fallar o cómo le va a ir a una persona en un trabajo. (ASO, cap. 1)"
    },
    {
     "t": "Las dos tienen problemas distintos. La generativa es muy capaz pero todavía poco confiable y fácil de usar mal. La predictiva sobre personas muchas veces no funciona tan bien como se promete, porque predecir el comportamiento humano es muy difícil. (ASO, cap. 1)"
    },
    {
     "t": "**Multimodal:** un modelo que combina varios tipos de dato, por ejemplo recibe un texto y genera una imagen. (PRI, 1.1.5) **Agente:** un sistema que percibe su entorno y actúa sobre él con cierto grado de autonomía, usando herramientas para lograr objetivos, como buscar en la web o completar un formulario. (OCDE-AG; se profundiza en M12)"
    }
   ],
   "ejemplo": {
    "F": "generativa: redactar el borrador de una respuesta a una consulta ciudadana. Predictiva: estimar cuántas solicitudes de un trámite van a llegar en marzo para asignar personal.",
    "C": "generativa: pedirle a un chat ideas para un cumpleaños. Predictiva: la app del banco que te marca un pago como posible fraude."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "predice un comportamiento futuro para orientar una decisión de hoy. Es justamente el tipo de uso sobre personas que pide más cuidado. Fuente: ASO, cap. 1.",
     "tipo": "mc",
     "texto": "Un sistema estima qué solicitantes de un subsidio tienen más probabilidad de dejar de cumplir requisitos el año próximo. ¿Qué tipo de IA es?",
     "opciones": [
      {
       "t": "Generativa.",
       "ok": false
      },
      {
       "t": "Predictiva.",
       "ok": true
      },
      {
       "t": "No es IA.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "crea contenido nuevo a partir de una instrucción. Fuente: ASO, cap. 1.",
     "tipo": "mc",
     "texto": "¿Cuál es un ejemplo de IA generativa?",
     "opciones": [
      {
       "t": "Un termómetro digital.",
       "ok": false
      },
      {
       "t": "Un programa que crea una imagen a partir de una descripción.",
       "ok": true
      },
      {
       "t": "Un buscador de expedientes por número.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "los modelos generativos aprenden las estadísticas del lenguaje, no el significado de sus respuestas. Fuente: PRI, 1.2.1.",
     "tipo": "vf",
     "texto": "Verdadero o falso: un texto escrito por un chat puede sonar muy seguro y aun así estar equivocado.",
     "ok": true
    },
    {
     "flags": [],
     "expl": "según la OCDE, un agente percibe y actúa sobre su entorno con cierto grado de autonomía y usa herramientas para lograr objetivos. Por eso se le dan permisos con cuidado (M7 y M12). Fuente: OCDE-AG.",
     "tipo": "mc",
     "texto": "¿Qué distingue a un agente de un chat común?",
     "opciones": [
      {
       "t": "Habla más idiomas.",
       "ok": false
      },
      {
       "t": "Puede actuar con cierta autonomía y usar herramientas para hacer tareas, no solo responder.",
       "ok": true
      },
      {
       "t": "No necesita datos.",
       "ok": false
      }
     ]
    }
   ],
   "min": 8,
   "objetivo": "distinguir IA generativa de IA predictiva y explicar qué son los modelos multimodales y los agentes.",
   "arranque": {
    "texto": "¿Qué tienen en común un chat que escribe una carta y un programa que calcula quién tiene más riesgo de no pagar un préstamo?",
    "opciones": []
   },
   "esquema": "dos tarjetas enfrentadas. Generativa (\"crea\": carta, imagen, resumen) y predictiva (\"anticipa\": riesgo, demanda, fallas).",
   "mito": "\"Si la IA puede escribir un poema, también puede predecir quién va a cometer un delito.\" Son tecnologías distintas, con límites distintos. (ASO, cap. 1)",
   "cierre": {
    "texto": "¿qué tipo de IA \"anticipa\" y cuál \"crea\"?",
    "resp": "predictiva anticipa, generativa crea",
    "nota": ""
   }
  },
  "M1.4a": {
   "id": "M1.4a",
   "titulo": "Qué hace la IA: tareas típicas",
   "explicacion": [
    {
     "t": "Más que preguntar \"¿esto tiene IA?\", sirve preguntar **qué tarea hace**."
    },
    {
     "t": "**Clasificar:** asignar una categoría (spam o no spam, el tema de un reclamo). **Predecir o estimar:** dar un número o una probabilidad (demanda, tiempo, riesgo). (PRI, 1.1.1)"
    },
    {
     "t": "**Recomendar:** sugerir opciones según lo que hiciste antes. **Detectar anomalías:** marcar lo que no encaja (una factura rara, un pago sospechoso). **Agrupar:** juntar casos parecidos sin categorías previas."
    },
    {
     "t": "**Generar:** crear texto, imágenes o audio. **Traducir, transcribir y resumir:** pasar un contenido a otra forma. Prince los muestra como tareas de salida \"estructurada\": audio a texto, inglés a francés, descripción a imagen. (PRI, 1.1.5)"
    },
    {
     "t": "**Conversar:** mantener un diálogo, como los asistentes de voz o los chats."
    }
   ],
   "ejemplo": {},
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "busca lo que no encaja con el patrón normal. Se usa en control y en detección de fraude.",
     "tipo": "mc",
     "texto": "Un sistema marca las facturas de un proveedor que se apartan mucho de lo habitual. ¿Qué tarea hace?",
     "opciones": [
      {
       "t": "Generar.",
       "ok": false
      },
      {
       "t": "Detectar anomalías.",
       "ok": true
      },
      {
       "t": "Traducir.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "cada tarea transforma la entrada de una manera distinta. Fuente: PRI, 1.1.",
     "tipo": "unir",
     "texto": "Uní tarea y ejemplo.",
     "pares": [
      [
       "clasificar",
       "decidir si un correo es spam"
      ],
      [
       "resumir",
       "convertir un acta de 20 páginas en 10 líneas"
      ],
      [
       "recomendar",
       "sugerirte una serie"
      ],
      [
       "transcribir",
       "pasar a texto el audio de una reunión"
      ]
     ]
    },
    {
     "flags": [],
     "expl": "asigna una de dos categorías. Prince lo llama clasificación binaria. Fuente: PRI, 1.1.1.",
     "tipo": "mc",
     "texto": "Un modelo lee una reseña de un restaurante y dice si es positiva o negativa. ¿Qué tarea hace?",
     "opciones": [
      {
       "t": "Clasificar.",
       "ok": true
      },
      {
       "t": "Agrupar.",
       "ok": false
      },
      {
       "t": "Generar.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "un asistente de voz transcribe lo que decís, interpreta el pedido, genera una respuesta y la convierte en voz.",
     "tipo": "vf",
     "texto": "Verdadero o falso: un mismo producto puede combinar varias tareas.",
     "ok": true
    }
   ],
   "min": 6,
   "objetivo": "reconocer la tarea que resuelve un sistema de IA: clasificar, predecir, recomendar, detectar anomalías, agrupar, generar, traducir, resumir o conversar.",
   "arranque": {
    "texto": "pensá en la última app que usaste. ¿Qué hizo por vos: ordenó algo, te recomendó algo o escribió algo?",
    "opciones": []
   },
   "esquema": "grilla de 9 íconos ilustrados, uno por tarea (íconos de RIL).",
   "cierre": {
    "texto": "nombrá tres tareas típicas de la IA",
    "resp": "clasificar, predecir y generar",
    "nota": "por ejemplo"
   }
  },
  "M1.4b": {
   "id": "M1.4b",
   "titulo": "La IA en el Estado y en tu vida",
   "explicacion": [
    {
     "t": "Mucha IA es invisible: el corrector ortográfico, el filtro de spam, el autocompletado, el reconocimiento de voz. Funciona tan bien que ya no la notamos. (ASO, cap. 1)"
    },
    {
     "t": "Hay IA que ayuda y no genera problemas, e IA que plantea dudas: o porque no funciona como se promete, o porque funciona demasiado bien en manos equivocadas. El reconocimiento facial, por ejemplo, puede ser muy preciso y aun así usarse para vigilar a manifestantes. (ASO, cap. 1)"
    },
    {
     "t": "Uruguay tiene un **Observatorio de IA en el Estado** (2024), que incluyó un primer relevamiento de casos de uso de IA en organismos públicos y una guía de transparencia algorítmica. (ENIA) Su listado reúne decenas de iniciativas de organismos uruguayos. (OBS)",
     "ruta": "F"
    },
    {
     "t": "Algunos casos del Observatorio:",
     "ruta": "F",
     "sub": [
      "AGESIC: un modelo lee la descripción de cada pedido que llega a su mesa de soporte interno y le asigna categoría y técnico responsable. Está en producción desde 2022.",
      "Intendencia de Montevideo: búsqueda de la reglamentación del Digesto sobre permisos de construcción.",
      "Gobiernos departamentales: un asistente que responde consultas sobre normativa interna de recursos humanos.",
      "Ceibal: un sistema que asiste en la corrección de la prueba Acredita EBI de ANEP. (OBS)"
     ]
    },
    {
     "t": "Cuando el Estado usa IA para decidir sobre personas, la persona no puede \"elegir otro proveedor\". Por eso la vara es más alta que en una empresa. (ASO, cap. 1; se profundiza en M3)",
     "ruta": "F"
    },
    {
     "t": "En tu día a día: recomendaciones de series y música, traductores, el desbloqueo con la cara, el mapa que estima cuánto vas a tardar, el banco que detecta un pago raro.",
     "ruta": "C"
    },
    {
     "t": "En la educación pública uruguaya, Ceibal enseña cómo funciona la IA, su potencial y sus límites desde primaria. (ENIA)",
     "ruta": "C"
    },
    {
     "t": "Saber qué tipo de IA tenés adelante te ayuda a confiar cuando corresponde y a desconfiar cuando hace falta.",
     "ruta": "C"
    }
   ],
   "ejemplo": {},
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "funciona tan bien que dejamos de verlo como IA. Fuente: ASO, cap. 1.",
     "tipo": "mc",
     "texto": "¿Cuál de estos es un ejemplo de \"IA invisible\"?",
     "opciones": [
      {
       "t": "El corrector ortográfico del celular.",
       "ok": true
      },
      {
       "t": "Un robot humanoide.",
       "ok": false
      },
      {
       "t": "Una película de ciencia ficción.",
       "ok": false
      }
     ]
    },
    {
     "flags": [
      "F"
     ],
     "expl": "se lanzó en 2024 como compromiso del Quinto Plan de Acción Nacional de Gobierno Abierto. Fuente: ENIA, \"Principales hitos\".",
     "tipo": "mc",
     "texto": "¿Qué incluyó en su etapa inicial el Observatorio de IA en el Estado?",
     "opciones": [
      {
       "t": "Un relevamiento de casos de uso de IA en organismos públicos y una guía de transparencia algorítmica.",
       "ok": true
      },
      {
       "t": "Un chat para hacer trámites.",
       "ok": false
      },
      {
       "t": "Una ley que prohíbe la IA.",
       "ok": false
      }
     ]
    },
    {
     "flags": [
      "C"
     ],
     "expl": "recomienda a partir de lo que miraste vos y gente con gustos parecidos.",
     "tipo": "mc",
     "texto": "¿Cuál de estas apps usa IA para recomendar?",
     "opciones": [
      {
       "t": "La calculadora.",
       "ok": false
      },
      {
       "t": "La plataforma que te sugiere qué serie mirar.",
       "ok": true
      },
      {
       "t": "El reloj despertador.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "el reconocimiento facial puede ser muy preciso y aun así usarse para vigilar. Importa si funciona y también para qué se usa. Fuente: ASO, cap. 1.",
     "tipo": "vf",
     "texto": "Verdadero o falso: una IA que funciona muy bien nunca puede causar daño.",
     "ok": false
    }
   ],
   "min": 7,
   "objetivo": "reconocer usos de IA en tu entorno y en el sector público uruguayo.",
   "arranque": {
    "texto": "¿Cuántas veces creés que usaste IA hoy sin darte cuenta?",
    "opciones": [
     "Ninguna",
     "1 o 2",
     "Más de 5"
    ]
   },
   "cierre": {
    "texto": "dá un ejemplo de IA que usaste esta semana y qué tarea hizo.",
    "resp": null,
    "abierta": true
   }
  },
  "M1.5a": {
   "id": "M1.5a",
   "titulo": "Patrones, no comprensión",
   "explicacion": [
    {
     "t": "Los chats aprenden patrones estadísticos de sus datos de entrenamiento, que en su mayoría vienen de la web, y generan texto nuevo a partir de esos patrones. No necesariamente recuerdan lo que había en esos datos. (ASO, cap. 1)"
    },
    {
     "t": "Un modelo de texto puede parecer inteligente: le hacés una pregunta y completa la respuesta más probable. Pero solo conoce las estadísticas del lenguaje, no el significado de lo que responde. (PRI, 1.2.1)"
    },
    {
     "t": "Un ejemplo famoso: en el video de presentación de su chat, Google mostró una respuesta que decía que el telescopio James Webb había sacado la primera foto de un planeta fuera del sistema solar. Era falso, un astrofísico lo señaló y el valor de mercado de la empresa cayó en cien mil millones de dólares. (ASO, cap. 1)"
    },
    {
     "t": "Cuando un chat dice que tiene sentimientos o conciencia, no hay base científica para creerle. Así lo sostiene la mayoría de quienes investigan en IA. (ASO, cap. 1)"
    },
    {
     "t": "Conclusión práctica: la fluidez no es prueba de verdad. Lo importante se verifica (M2)."
    }
   ],
   "ejemplo": {
    "F": "un chat redacta un informe que cita una ley de gestión documental, con número y fecha que suenan creíbles. Antes de firmarlo, buscás esa ley en IMPO. Si no aparece, la inventó.",
    "C": "le preguntás a un chat el horario de una farmacia de tu barrio y te da uno con total seguridad. Mejor confirmarlo en la web de la farmacia o llamando."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "no tiene intención de engañar. Produce lo que suena probable, que no siempre es lo verdadero. Fuentes: ASO, cap. 1; PRI, 1.2.1.",
     "tipo": "mc",
     "texto": "¿Por qué un chat puede inventar un dato?",
     "opciones": [
      {
       "t": "Porque miente a propósito.",
       "ok": false
      },
      {
       "t": "Porque genera texto a partir de patrones estadísticos y no necesariamente recuerda o comprueba los hechos.",
       "ok": true
      },
      {
       "t": "Porque está conectado a una base de datos equivocada.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "la mayoría de quienes investigan en IA no ve base científica para esas afirmaciones. Fuente: ASO, cap. 1.",
     "tipo": "vf",
     "texto": "Verdadero o falso: si un chat afirma que tiene sentimientos, eso prueba que es consciente.",
     "ok": false
    },
    {
     "flags": [],
     "expl": "hasta un ejemplo elegido para la publicidad tenía un error de hechos. Fuente: ASO, cap. 1.",
     "tipo": "mc",
     "texto": "¿Qué error cometió el chat de Google en su video de presentación?",
     "opciones": [
      {
       "t": "Atribuyó al telescopio James Webb la primera foto de un planeta fuera del sistema solar, y no era así.",
       "ok": true
      },
      {
       "t": "Se negó a responder.",
       "ok": false
      },
      {
       "t": "Respondió en otro idioma.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "el chat puede confirmar con la misma seguridad un dato inventado. La verificación tiene que ser en otra fuente. Se profundiza en M2.3.",
     "tipo": "mc",
     "texto": "Un chat te da un número de resolución para citar en una nota oficial. ¿Qué hacés?",
     "opciones": [
      {
       "t": "Lo copio tal cual: los chats no se equivocan con números.",
       "ok": false
      },
      {
       "t": "Lo verifico en la fuente oficial antes de usarlo.",
       "ok": true
      },
      {
       "t": "Le pregunto al mismo chat si está seguro y, si dice que sí, lo uso.",
       "ok": false
      }
     ]
    }
   ],
   "min": 7,
   "objetivo": "explicar por qué un chat puede escribir con fluidez y aun así equivocarse.",
   "arranque": {
    "texto": "si un chat te responde con seguridad y buena redacción, ¿qué tan probable es que tenga razón?",
    "opciones": [
     "Siempre",
     "Casi siempre",
     "Depende"
    ]
   },
   "mito": "\"Si lo dice con tanta seguridad, debe saberlo.\"",
   "cierre": {
    "texto": "completá: \"La fluidez no es prueba de ______.\"",
    "resp": "verdad",
    "nota": ""
   }
  },
  "M1.5b": {
   "id": "M1.5b",
   "titulo": "Probabilidad, no certeza",
   "explicacion": [
    {
     "t": "Muchos modelos devuelven **probabilidades**: un clasificador, por ejemplo, da la probabilidad de cada categoría. Una probabilidad alta no es una certeza. (PRI, 1.1.1)"
    },
    {
     "t": "La IA encuentra **correlaciones**, cosas que suelen aparecer juntas. Eso no prueba que una cause la otra. Hay estudios que dijeron detectar COVID-19 en radiografías, pero en varios todas las imágenes con COVID eran de personas adultas y todas las sin COVID eran de niñas y niños. El sistema aprendió a distinguir edades, no la enfermedad. (ASO, cap. 1)"
    },
    {
     "t": "Las cosas cambian. Google Flu Trends buscaba anticipar brotes de gripe a partir de las búsquedas en Google. Funcionó un tiempo y después falló: no distinguía el pánico causado por las noticias de los casos reales, y los cambios en el propio buscador alteraron cómo buscaba la gente. (ASO, cap. 1)"
    },
    {
     "t": "Un error común es **evaluar el sistema con los mismos datos con los que aprendió**, que es como darle las respuestas antes del examen. Un estudio aseguró predecir canciones exitosas con 97 % de acierto. Al corregir ese error, el sistema no funcionaba mejor que tirar una moneda. (ASO, cap. 1)"
    },
    {
     "t": "Predecir el comportamiento de las personas es especialmente difícil. Algunas herramientas usadas en el mundo para estimar el \"riesgo\" de personas acusadas de delitos acertaron apenas un poco más que el azar. (ASO, cap. 1)"
    }
   ],
   "ejemplo": {
    "F": "un modelo marca solicitudes de un beneficio como \"probable fraude\". Es una señal para revisar, no una prueba. La decisión y la responsabilidad siguen siendo de una persona.",
    "C": "la app del clima dice \"70 % de probabilidad de lluvia\" y no llueve. No se equivocó: avisó que era probable, no seguro."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "una probabilidad es una señal, no un veredicto. En decisiones sobre derechos, siempre revisa una persona (M3.6). Fuente: PRI, 1.1.1.",
     "tipo": "mc",
     "texto": "Un modelo asigna 80 % de probabilidad de fraude a una solicitud. ¿Qué significa?",
     "opciones": [
      {
       "t": "Que es fraude con seguridad.",
       "ok": false
      },
      {
       "t": "Que tiene rasgos parecidos a casos de fraude anteriores y conviene revisarla.",
       "ok": true
      },
      {
       "t": "Que hay que rechazarla automáticamente.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "los datos tenían un atajo (la edad) y el sistema lo aprendió. Por eso importa cómo se arma el conjunto de datos. Fuente: ASO, cap. 1.",
     "tipo": "mc",
     "texto": "En los estudios de radiografías, ¿qué aprendió en realidad el sistema?",
     "opciones": [
      {
       "t": "A detectar COVID-19.",
       "ok": false
      },
      {
       "t": "A distinguir radiografías de personas adultas y de niñas y niños.",
       "ok": true
      },
      {
       "t": "A leer el nombre del paciente.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "el patrón que había aprendido dejó de valer. Fuente: ASO, cap. 1.",
     "tipo": "mc",
     "texto": "¿Por qué falló Google Flu Trends?",
     "opciones": [
      {
       "t": "Porque las búsquedas cambiaron por las noticias y por cambios en el propio buscador, y el modelo no lo tuvo en cuenta.",
       "ok": true
      },
      {
       "t": "Porque se apagaron los servidores.",
       "ok": false
      },
      {
       "t": "Porque nadie buscaba \"gripe\".",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "hay que saber cómo se midió. El estudio de las canciones exitosas evaluó el modelo con datos que ya había visto y, al corregirlo, el acierto cayó al nivel del azar. Fuente: ASO, cap. 1.",
     "tipo": "vf",
     "texto": "Verdadero o falso: si un estudio dice que su modelo acierta el 97 %, eso alcanza para confiar en él.",
     "ok": false
    }
   ],
   "min": 8,
   "objetivo": "explicar por qué las salidas de la IA son probables y no seguras, y por qué una correlación no prueba una causa.",
   "arranque": {
    "texto": "si un sistema dice que alguien tiene \"alto riesgo\", ¿quiere decir que eso va a pasar?",
    "opciones": []
   },
   "esquema": "un termómetro de probabilidad (0 a 100 %) con la leyenda \"alto riesgo ≠ certeza\". Al lado, el caso de las radiografías: \"lo que creíamos que aprendía / lo que aprendió\".",
   "cierre": {
    "texto": "completá: \"Correlación no es ______.\"",
    "resp": "causalidad",
    "nota": ""
   }
  },
  "M1.5c": {
   "id": "M1.5c",
   "titulo": "IA y empleo",
   "explicacion": [
    {
     "t": "Un trabajo está hecho de muchas tareas. La IA suele automatizar o acelerar algunas, como resumir, clasificar o redactar borradores, pero rara vez todas."
    },
    {
     "t": "Que una tarea se pueda automatizar no decide qué pasa con el trabajo. Usar la IA para reemplazar personas o para potenciar lo que hacen son, en buena medida, **decisiones sociales y políticas**, no consecuencias inevitables de la tecnología. (ASO, cap. 1)"
    },
    {
     "t": "Ya hay conflictos. En las huelgas de Hollywood de 2023, actrices y actores reclamaron que los estudios no usaran su imagen para generar videos nuevos sin pagarles. (ASO, cap. 1)"
    },
    {
     "t": "La OCDE recomienda a los gobiernos preparar la transformación del trabajo con diálogo social, formación a lo largo de la vida y apoyo a quienes pierdan su empleo, para que los beneficios se repartan de forma amplia y justa. (OCDE, 2.4)"
    },
    {
     "t": "La Estrategia Nacional de IA prevé un plan de formación integral para todas las personas del Estado involucradas, en todos los niveles. (ENIA, línea 2.4)"
    }
   ],
   "ejemplo": {
    "F": "en una oficina de atención, la IA puede redactar respuestas a preguntas frecuentes. Escuchar, resolver casos complejos y decidir siguen siendo tareas de las personas. La pregunta es cómo se reorganiza el trabajo y quién decide.",
    "C": "en tu trabajo, pensá qué tareas repetís todos los días. Probablemente algunas se puedan acelerar con IA y otras no."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "un trabajo combina muchas tareas, y la IA suele cambiar algunas.",
     "tipo": "mc",
     "texto": "¿Qué suele automatizar la IA?",
     "opciones": [
      {
       "t": "Trabajos completos, de un día para el otro.",
       "ok": false
      },
      {
       "t": "Algunas tareas dentro de un trabajo.",
       "ok": true
      },
      {
       "t": "Nada, porque no funciona.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "la recomendación habla de una transición justa con diálogo social y protección. Fuente: OCDE, 2.4.",
     "tipo": "mc",
     "texto": "Según la recomendación de la OCDE, ¿qué deberían hacer los gobiernos ante los cambios en el trabajo?",
     "opciones": [
      {
       "t": "Promover el diálogo social, la formación a lo largo de la vida y el apoyo a quienes pierdan su empleo.",
       "ok": true
      },
      {
       "t": "Prohibir la IA.",
       "ok": false
      },
      {
       "t": "Dejar que el mercado lo resuelva solo.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "la tecnología abre posibilidades, y las personas y las instituciones deciden cómo usarlas. Fuente: ASO, cap. 1.",
     "tipo": "vf",
     "texto": "Verdadero o falso: usar la IA para reemplazar o para potenciar a las personas es, en buena medida, una decisión social y política.",
     "ok": true
    },
    {
     "flags": [],
     "expl": "temían que los estudios entrenaran IA con su imagen y su trabajo anterior y los usaran sin compensación. Fuente: ASO, cap. 1.",
     "tipo": "mc",
     "texto": "¿Qué reclamaban actrices y actores en las huelgas de Hollywood de 2023?",
     "opciones": [
      {
       "t": "Que no se usara su imagen para generar videos nuevos sin pagarles.",
       "ok": true
      },
      {
       "t": "Más IA en los rodajes.",
       "ok": false
      },
      {
       "t": "Menos horas de grabación.",
       "ok": false
      }
     ]
    }
   ],
   "min": 7,
   "objetivo": "distinguir entre automatizar tareas y reemplazar trabajos completos, y reconocer que el impacto depende de decisiones sociales y políticas.",
   "arranque": {
    "texto": "¿Creés que la IA va a hacer tu trabajo?",
    "opciones": [
     "Todo",
     "Una parte",
     "Nada",
     "No sé"
    ]
   },
   "mito": "\"La IA va a hacer desaparecer todos los trabajos\" o \"no va a cambiar nada\". Lo más probable está en el medio y depende de cómo se decida usarla.",
   "cierre": {
    "texto": "nombrá una tarea de tu día que la IA podría acelerar y una que no.",
    "resp": null,
    "abierta": true
   }
  },
  "M7.1a": {
   "id": "M7.1a",
   "titulo": "Phishing potenciado con IA",
   "explicacion": [
    {
     "t": "El **phishing** es un mensaje que se hace pasar por alguien de confianza (un banco, un organismo, tu jefa) para que hagas clic en un enlace, des una contraseña o pagues algo. Tiene variantes:",
     "sub": [
      "por SMS (*smishing*);",
      "por llamada (*vishing*);",
      "dirigido a una persona en particular (*spear phishing*);",
      "con códigos QR (*quishing*). (AG-PH)"
     ]
    },
    {
     "t": "La IA generativa reduce el tiempo y el esfuerzo que necesitan los delincuentes para engañar. Les permite escribir mensajes sin errores, traducirlos, armar perfiles falsos y crear sitios con chats que parecen reales. (IC3)"
    },
    {
     "t": "Por eso las faltas de ortografía ya no alcanzan como señal. Las señales que siguen sirviendo son:",
     "sub": [
      "la **urgencia** (\"tu cuenta se bloquea hoy\");",
      "un **remitente** que no coincide;",
      "**enlaces o archivos** inesperados;",
      "un **pedido de datos** o de dinero. (AG-PH; MI-DF)"
     ]
    },
    {
     "t": "\"Nadie debe pedirte que reveles contraseñas, PIN, códigos de seguridad de la tarjeta de crédito.\" (AG-PH)"
    },
    {
     "t": "El *whaling* apunta a personas con cargos altos o se hace pasar por ellas, y a veces empieza con una llamada para ganar confianza. Busca transferencias, credenciales o información financiera. (CERT-WH)"
    }
   ],
   "ejemplo": {
    "F": "te llega un correo con el nombre de la dirección de tu área, perfectamente redactado: \"Necesito que hoy mismo actualices tu usuario del sistema de expedientes en este enlace\". La redacción impecable no prueba nada. Fijate en la dirección real del remitente y entrá al sistema como siempre, sin usar el enlace.",
    "C": "un SMS dice que tenés un paquete retenido y que pagues 90 pesos para liberarlo. Ningún correo serio cobra por un enlace en un SMS."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "el FBI advierte que la IA reduce el tiempo y el esfuerzo que necesitan los delincuentes y hace más creíbles sus mensajes. Fuente: IC3.",
     "tipo": "mc",
     "texto": "¿Por qué las faltas de ortografía ya no son una buena señal de phishing?",
     "opciones": [
      {
       "t": "Porque los bancos ahora escriben con errores.",
       "ok": false
      },
      {
       "t": "Porque la IA generativa permite escribir mensajes falsos sin errores y en cualquier idioma.",
       "ok": true
      },
      {
       "t": "Porque el phishing desapareció.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "la urgencia y el pedido de datos o dinero son las señales que más se repiten. El logo y la buena redacción se copian fácil. Fuentes: AG-PH; MI-DF.",
     "tipo": "mc",
     "texto": "¿Cuál de estas señales sigue siendo útil para detectar phishing?",
     "opciones": [
      {
       "t": "Que el mensaje tenga logo.",
       "ok": false
      },
      {
       "t": "Que te apuren y te pidan datos o un pago.",
       "ok": true
      },
      {
       "t": "Que esté bien redactado.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "\"Nadie debe pedirte que reveles contraseñas, PIN, códigos de seguridad de la tarjeta de crédito\". Fuente: AG-PH.",
     "tipo": "vf",
     "texto": "Verdadero o falso: si alguien de \"soporte técnico\" te pide tu contraseña para ayudarte, es razonable dársela.",
     "ok": false
    },
    {
     "flags": [],
     "expl": "es una modalidad que alertó el Ministerio del Interior: el código era el de registro de WhatsApp. Nunca compartas ese código ni el PIN de verificación en dos pasos. Fuente: VISH.",
     "tipo": "mc",
     "texto": "Te llaman por WhatsApp de un supuesto organismo de salud y te piden un código de seis números que te llegó por SMS. ¿Qué es probable que estén intentando?",
     "opciones": [
      {
       "t": "Quedarse con tu cuenta de WhatsApp.",
       "ok": true
      },
      {
       "t": "Darte un turno.",
       "ok": false
      },
      {
       "t": "Actualizar tu vacuna.",
       "ok": false
      }
     ]
    }
   ],
   "min": 7,
   "objetivo": "reconocer las señales de un mensaje de phishing y explicar qué cambia cuando lo escribe una IA.",
   "arranque": {
    "texto": "antes, muchos correos falsos se delataban por las faltas de ortografía. ¿Creés que eso sigue sirviendo?",
    "opciones": [
     "Sí",
     "No",
     "A veces"
    ]
   },
   "caso": "el Ministerio del Interior alertó sobre llamadas por WhatsApp de supuestos funcionarios de ASSE. Pedían un código de seis números \"para corroborar las dosis\" de la vacuna. Ese código era el de registro de WhatsApp, y la víctima perdía el control de su cuenta. (VISH)",
   "mito": "\"Un mensaje bien escrito es confiable.\"",
   "cierre": {
    "texto": "nombrá dos señales de phishing que siguen sirviendo aunque el mensaje esté perfecto",
    "resp": "urgencia, pedido de datos o dinero",
    "nota": "(también vale: remitente que no coincide, enlace inesperado)"
   }
  },
  "M7.1b": {
   "id": "M7.1b",
   "titulo": "Deepfakes de voz y video",
   "explicacion": [
    {
     "t": "Un **deepfake** es un audio, una imagen o un video generado o alterado con IA para que alguien parezca decir o hacer algo que nunca dijo ni hizo."
    },
    {
     "t": "Con unos pocos segundos de audio se puede clonar una voz. El FBI advierte sobre audios cortos con la voz de un familiar \"en crisis\" que pide dinero urgente, y sobre videollamadas con supuestos ejecutivos o autoridades. (IC3)"
    },
    {
     "t": "**Caso Arup (2024):** un empleado de finanzas de la oficina de Hong Kong de Arup, una firma de ingeniería y diseño, participó en una videollamada con el supuesto director financiero y otros colegas. Todos eran deepfakes. Al principio dudó, pero terminó haciendo 15 transferencias por 200 millones de dólares de Hong Kong (unos 25 millones de dólares estadounidenses). La empresa confirmó que se usaron voces e imágenes falsas. (ARUP)"
    },
    {
     "t": "**En Uruguay:** circularon videos hechos con IA con la imagen del presidente Yamandú Orsi (2025), del presidente del BCU (2024) y de la ministra Fernanda Cardona, a quien hicieron \"promocionar\" un programa de inversión de UTE que no existe (2026). (ORSI; BCU; CARD)"
    },
    {
     "t": "Algunas señales: manos, dientes u ojos raros, sombras incorrectas, retrasos o movimientos poco naturales, y un tono o unas palabras que no son los de esa persona. (IC3) En una videollamada, podés pedirle a la persona que gire la cabeza: la imagen suele deformarse. (ARUP)"
    },
    {
     "t": "**Cuidado:** las señales cada vez son más difíciles de ver. La defensa más fuerte no es detectar el deepfake, sino **verificar por otro canal** (M7.1c)."
    }
   ],
   "ejemplo": {
    "F": "recibís un audio de WhatsApp con la voz de la directora: \"Estoy en una reunión, no puedo hablar. Necesito que hoy pagues esta factura urgente a este proveedor nuevo\". Voz conocida + urgencia + cambio de procedimiento = parar y verificar.",
    "C": "en redes ves un video de una autoridad recomendando una plataforma de inversión con ganancias garantizadas. El BCU recuerda que sus autoridades nunca hacen recomendaciones sobre mecanismos de inversión. (BCU)"
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "dudó al principio, pero ver y escuchar a personas conocidas disipó sus dudas. Fuente: ARUP.",
     "tipo": "mc",
     "texto": "¿Qué convenció al empleado de Arup de hacer las transferencias?",
     "opciones": [
      {
       "t": "Un correo con faltas de ortografía.",
       "ok": false
      },
      {
       "t": "Una videollamada en la que el director financiero y otros colegas parecían reales, pero eran deepfakes.",
       "ok": true
      },
      {
       "t": "Una carta en papel.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "el MIEM aclaró que el programa del video no existía y que la voz había sido alterada con IA. El Ministerio del Interior pide no entrar al enlace ni compartirlo. Fuentes: CARD; ORSI.",
     "tipo": "mc",
     "texto": "Un video muestra a una ministra recomendando un \"programa de inversión ciudadana\". ¿Qué hacés?",
     "opciones": [
      {
       "t": "Invierto rápido, antes de que se termine.",
       "ok": false
      },
      {
       "t": "Lo verifico en los canales oficiales del ministerio y no ingreso al enlace.",
       "ok": true
      },
      {
       "t": "Lo comparto para que más gente se entere.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "la clonación de voz puede imitar a un familiar con pocos segundos de audio. Fuente: IC3.",
     "tipo": "vf",
     "texto": "Verdadero o falso: si la voz suena exactamente como la de un familiar, la llamada es auténtica.",
     "ok": false
    },
    {
     "flags": [],
     "expl": "al girar, la cara generada suele deformarse. Aun así, lo más seguro es verificar por otro canal. Fuente: ARUP.",
     "tipo": "mc",
     "texto": "¿Qué podés pedir en una videollamada para detectar un posible deepfake?",
     "opciones": [
      {
       "t": "Que la persona gire la cabeza.",
       "ok": true
      },
      {
       "t": "Que suba el volumen.",
       "ok": false
      },
      {
       "t": "Que se ponga anteojos de sol.",
       "ok": false
      }
     ]
    }
   ],
   "min": 8,
   "objetivo": "explicar qué es un deepfake, reconocer cómo se usa para estafar y nombrar algunas señales, sabiendo que no siempre alcanzan.",
   "arranque": {
    "texto": "si en una videollamada ves y escuchás a tu jefe pidiéndote algo, ¿podés estar segura o seguro de que es él?",
    "opciones": [
     "Sí",
     "No",
     "Depende"
    ]
   },
   "mito": "\"Yo me daría cuenta.\" El empleado de Arup también dudó al principio, y la videollamada lo convenció.",
   "cierre": {
    "texto": "completá: \"La mejor defensa ante un deepfake no es detectarlo, es ______ por otro canal.\"",
    "resp": "verificar",
    "nota": ""
   }
  },
  "M7.1c": {
   "id": "M7.1c",
   "titulo": "Verificar por un segundo canal",
   "explicacion": [
    {
     "t": "La consigna de la campaña de Interpol, a la que se sumó Uruguay, resume el hábito: **\"Espera. Verifica. No caigas en la trampa\"**. (MI-DF)"
    },
    {
     "t": "**Segundo canal:** cortá la llamada o no respondas el mensaje. Contactá a la persona o la institución por un medio que ya conocías: su número agendado, el teléfono oficial del banco, el sitio web escrito a mano. (MI-DF; IC3; AG-PH)"
    },
    {
     "t": "**Palabra clave:** acordá con tu familia una palabra o frase secreta para confirmar identidades en una emergencia. (MI-DF; IC3)"
    },
    {
     "t": "**Señales para frenar:** contacto que no pediste, urgencia, presión emocional, pedido de secreto, pagos por transferencia, criptomonedas o tarjetas de regalo, y alguien que quiere sacar la conversación de los canales oficiales. (MI-DF)"
    },
    {
     "t": "**En las organizaciones:** verificar en varios pasos las transacciones, con confirmación presencial para sumas grandes, y capacitar al personal sobre deepfakes e ingeniería social. (MI-DF)"
    },
    {
     "t": "Hablar con alguien de confianza antes de decidir también es un segundo canal. (MI-PREV; MI-DF)"
    }
   ],
   "ejemplo": {
    "F": "protocolo de la oficina: ningún cambio de cuenta bancaria de un proveedor se acepta por correo o WhatsApp. Se confirma llamando al número que ya figura en el registro de proveedores, nunca al que viene en el mensaje.",
    "C": "te escribe \"tu hija\" desde un número nuevo: \"Se me rompió el celular, necesito que me transfieras ya\". La llamás al número de siempre o le preguntás la palabra clave."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "verificar cortando y llamando a un número conocido es la recomendación del Ministerio del Interior y del FBI. Fuentes: MI-DF; IC3.",
     "tipo": "mc",
     "texto": "Te llama alguien del \"banco\" diciendo que detectaron un movimiento raro y te pide confirmar tus datos. ¿Qué es lo más seguro?",
     "opciones": [
      {
       "t": "Darle los datos, porque sabe tu nombre.",
       "ok": false
      },
      {
       "t": "Cortar y llamar al número oficial del banco que figura en tu tarjeta o en su sitio.",
       "ok": true
      },
      {
       "t": "Pedirle que te mande un SMS con un enlace.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "un clon de voz puede sonar igual, pero no conoce la palabra clave. Fuentes: MI-DF; IC3.",
     "tipo": "mc",
     "texto": "¿Para qué sirve acordar una palabra clave con la familia?",
     "opciones": [
      {
       "t": "Para confirmar la identidad en una llamada de emergencia que podría ser falsa.",
       "ok": true
      },
      {
       "t": "Para entrar al wifi.",
       "ok": false
      },
      {
       "t": "Para recordar contraseñas.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "\"Espera. Verifica. No caigas en la trampa\". Fuente: MI-DF.",
     "tipo": "orden",
     "texto": "Ordená los pasos ante un pedido urgente.",
     "items": [
      "frenar y no responder en el mismo canal",
      "contactar por un medio conocido",
      "recién ahí decidir"
     ]
    },
    {
     "flags": [],
     "expl": "el Ministerio del Interior y el FBI incluyen estos medios de pago entre las señales típicas de estafa. Fuentes: MI-DF; IC3.",
     "tipo": "vf",
     "texto": "Verdadero o falso: si te piden pagar con tarjetas de regalo o criptomonedas, es una señal de alerta.",
     "ok": true
    }
   ],
   "min": 6,
   "objetivo": "aplicar el hábito de verificación por un segundo canal y armar un protocolo simple para pedidos urgentes.",
   "arranque": {
    "texto": "te llega un pedido urgente de alguien conocido. ¿Qué hacés primero?",
    "opciones": [
     "Lo hago",
     "Respondo al mismo mensaje",
     "Contacto a esa persona por otra vía"
    ]
   },
   "esquema": "tres pasos ilustrados: frená, cambiá de canal, confirmá.",
   "cierre": {
    "texto": "completá la consigna: \"Espera. ______. No caigas en la trampa.\"",
    "resp": "Verifica",
    "nota": ""
   }
  },
  "M7.1d": {
   "id": "M7.1d",
   "titulo": "Qué hacer y a quién avisar",
   "explicacion": [
    {
     "t": "**Actuá rápido y sin vergüenza:** a cualquiera le puede pasar, y el tiempo importa."
    },
    {
     "t": "**Si diste una contraseña:** cambiala en el servicio que imitaron y activá el doble factor de autenticación. Avisá a la organización que suplantaron. (AG-PH)"
    },
    {
     "t": "**Si pagaste:** comunicate con tu banco lo antes posible. (MI-DF)"
    },
    {
     "t": "**Si dudás de un mensaje antes de actuar:** consultá a **Verificá**, el servicio del Ministerio del Interior: WhatsApp 098 111 911 o verifica@minterior.gub.uy, las 24 horas. Ellos contactan a la fuente oficial para confirmar. No es un canal de denuncias. (VERIF)"
    },
    {
     "t": "**Si fuiste víctima de una estafa (personas):** denunciá en la seccional de tu barrio, al 0800 5000 o en línea en https://denuncia.minterior.gub.uy/. (MI-PREV; MI-DF; VERIF)"
    },
    {
     "t": "**Si pasó en tu organización (incidente de seguridad):**",
     "sub": [
      "Avisá al equipo de informática o de seguridad de tu organización.",
      "Reportalo al **CERTuy** de inmediato y con la mayor cantidad de datos posible: formulario de contacto de su sitio, correo cert@cert.uy o teléfono (+598) 150 2378, las 24 horas. (CERT-C)",
      "Los sectores críticos tienen la obligación de reportar dentro de las 24 horas siguientes a detectar el incidente (Ley 20.212, art. 78). (CERT)"
     ]
    },
    {
     "t": "**No borres nada:** conservá los mensajes y el equipo tal como estaban, salvo medidas urgentes, para no alterar la evidencia. (CERT)"
    },
    {
     "t": "**Si se afectaron datos personales:** se denuncia ante la URCDP en un plazo de 72 horas (Decreto 64/020). (CERT)"
    }
   ],
   "ejemplo": {
    "F": "abriste un adjunto de un correo falso en la computadora de la oficina. No la apagues ni borres el correo. Avisá ya al equipo de informática, que reporta al CERTuy, y anotá la hora y lo que hiciste.",
    "C": "transferiste dinero a una cuenta por un pedido falso. Llamá ya a tu banco y hacé la denuncia en línea o en la seccional."
   },
   "preguntas": [
    {
     "flags": [
      "S"
     ],
     "expl": "es la primera recomendación de AGESIC si fuiste víctima de phishing. Fuente: AG-PH.",
     "tipo": "mc",
     "texto": "Pusiste tu contraseña en un sitio falso. ¿Qué hacés primero?",
     "opciones": [
      {
       "t": "Cambio la contraseña en el servicio real y activo el doble factor.",
       "ok": true
      },
      {
       "t": "Espero a ver si pasa algo.",
       "ok": false
      },
      {
       "t": "Borro el correo y me olvido.",
       "ok": false
      }
     ]
    },
    {
     "flags": [
      "F"
     ],
     "expl": "el CERTuy es el Centro Nacional de Respuesta a Incidentes de Seguridad Informática y recibe reportes las 24 horas. Fuente: CERT.",
     "tipo": "mc",
     "texto": "En tu organización detectan un incidente de seguridad. ¿A qué organismo nacional se reporta?",
     "opciones": [
      {
       "t": "A la Intendencia.",
       "ok": false
      },
      {
       "t": "Al CERTuy.",
       "ok": true
      },
      {
       "t": "A la Corte Electoral.",
       "ok": false
      }
     ]
    },
    {
     "flags": [],
     "expl": "el CERTuy pide no alterar la evidencia y conservar el sistema tal como estaba, salvo medidas urgentes. Fuente: CERT.",
     "tipo": "vf",
     "texto": "Verdadero o falso: después de un incidente, lo mejor es borrar todo para que no se propague.",
     "ok": false
    },
    {
     "flags": [
      "C"
     ],
     "expl": "son los canales que indica el Ministerio del Interior. Fuentes: MI-PREV; MI-DF.",
     "tipo": "mc",
     "texto": "Fuiste víctima de una estafa por WhatsApp. ¿Dónde podés denunciar?",
     "opciones": [
      {
       "t": "En la seccional policial, al 0800 5000 o en denuncia.minterior.gub.uy.",
       "ok": true
      },
      {
       "t": "Solo respondiendo al estafador.",
       "ok": false
      },
      {
       "t": "En ningún lado: no sirve.",
       "ok": false
      }
     ]
    }
   ],
   "min": 6,
   "objetivo": "actuar en los primeros minutos después de caer en una estafa o detectar un incidente, y saber a quién reportarlo.",
   "arranque": {
    "texto": "si hiciste clic en un enlace falso y pusiste tu contraseña, ¿qué harías primero?",
    "opciones": [
     "Nada, por vergüenza",
     "Cambio la contraseña",
     "Aviso a alguien"
    ]
   },
   "esquema": "árbol de decisión. ¿Qué pasó? → diste una contraseña / pagaste / pasó en tu trabajo / se expusieron datos personales → acción y contacto de cada caso.",
   "cierre": {
    "texto": "completá: \"Si pagaste por error, llamá a tu ______ lo antes posible.\"",
    "resp": "banco",
    "nota": ""
   }
  }
 },
 "misiones": {
  "M1-mision": {
   "id": "M1-mision",
   "tipo": "clasificar",
   "titulo": "¿Esto es IA?",
   "insignia": "Ojo clínico",
   "minimo": 12,
   "cajas": [
    {
     "id": "no",
     "t": "No es IA"
    },
    {
     "id": "clasifica",
     "t": "Clasifica, predice o recomienda"
    },
    {
     "id": "reconoce",
     "t": "Reconoce imágenes, voz o caras"
    },
    {
     "id": "genera",
     "t": "Genera contenido"
    }
   ],
   "tarjetas": [
    {
     "id": "1",
     "ruta": null,
     "t": "Un termostato mecánico que corta la calefacción cuando el metal se dilata",
     "caja": "no",
     "expl": "Funciona por un principio físico, sin datos ni aprendizaje (ASO, cap. 1)."
    },
    {
     "id": "2",
     "ruta": null,
     "t": "La calculadora del celular",
     "caja": "no",
     "expl": "Sigue reglas matemáticas exactas, escritas por una persona."
    },
    {
     "id": "3",
     "ruta": null,
     "t": "El filtro de spam del correo",
     "caja": "clasifica",
     "expl": "Aprendió de muchos correos clasificados a separar spam de correo útil. Es IA \"invisible\" (ASO, cap. 1)."
    },
    {
     "id": "4",
     "ruta": null,
     "t": "El desbloqueo del celular con tu cara",
     "caja": "reconoce",
     "expl": "Reconocimiento facial: compara tu cara con la registrada (ASO, cap. 1)."
    },
    {
     "id": "5",
     "ruta": null,
     "t": "Un chat que redacta un correo a partir de tres ideas",
     "caja": "genera",
     "expl": "Crea texto nuevo (IA generativa)."
    },
    {
     "id": "6",
     "ruta": null,
     "t": "Un programa que crea una ilustración a partir de una descripción",
     "caja": "genera",
     "expl": "Generador de imágenes (ASO, cap. 1; PRI, 1.1.5)."
    },
    {
     "id": "7",
     "ruta": null,
     "t": "Un semáforo con tiempos fijos programados",
     "caja": "no",
     "expl": "Repite un ciclo definido a mano. Si ajustara los tiempos aprendiendo del tránsito, sería otra cosa."
    },
    {
     "id": "8",
     "ruta": null,
     "t": "El traductor automático",
     "caja": "genera",
     "expl": "Produce un texto nuevo en otro idioma. Prince lo trata como una tarea de salida estructurada (PRI, 1.1.5)."
    },
    {
     "id": "9",
     "ruta": null,
     "t": "Un asistente que pasa a texto el audio de una reunión",
     "caja": "reconoce",
     "expl": "Reconocimiento de voz, alimentado por aprendizaje profundo (PRI, cap. 1)."
    },
    {
     "id": "10",
     "ruta": null,
     "t": "Una planilla con la fórmula SUMA en una columna",
     "caja": "no",
     "expl": "Es una operación definida, sin inferencia."
    },
    {
     "id": "11F",
     "ruta": "F",
     "t": "Un formulario web que rechaza una cédula con el dígito verificador mal",
     "caja": "no",
     "expl": "Aplica una regla matemática fija."
    },
    {
     "id": "12F",
     "ruta": "F",
     "t": "Un sistema que sugiere a qué oficina derivar un expediente según su texto",
     "caja": "clasifica",
     "expl": "Infiere el tema a partir del texto y recomienda (ENIA, definición)."
    },
    {
     "id": "13F",
     "ruta": "F",
     "t": "Un modelo que estima cuántas solicitudes de un trámite llegarán el mes próximo",
     "caja": "clasifica",
     "expl": "Predice un número a partir de datos históricos."
    },
    {
     "id": "14F",
     "ruta": "F",
     "t": "Un sistema que marca facturas de proveedores fuera de lo habitual",
     "caja": "clasifica",
     "expl": "Detección de anomalías: señala lo que se aparta del patrón para que alguien lo revise."
    },
    {
     "id": "15F",
     "ruta": "F",
     "t": "Un asistente de atención que redacta respuestas a consultas ciudadanas",
     "caja": "genera",
     "expl": "IA generativa. Lo que responde tiene que poder verificarse (M1.5a, M2)."
    },
    {
     "id": "11C",
     "ruta": "C",
     "t": "La alarma del despertador",
     "caja": "no",
     "expl": "Suena a la hora que fijaste."
    },
    {
     "id": "12C",
     "ruta": "C",
     "t": "La plataforma que te sugiere qué serie mirar",
     "caja": "clasifica",
     "expl": "Recomienda a partir de lo que viste vos y gente con gustos parecidos."
    },
    {
     "id": "13C",
     "ruta": "C",
     "t": "El mapa que estima cuánto vas a tardar en llegar",
     "caja": "clasifica",
     "expl": "Predice un tiempo a partir de datos de tránsito."
    },
    {
     "id": "14C",
     "ruta": "C",
     "t": "El banco que te avisa de un pago con tarjeta que parece raro",
     "caja": "clasifica",
     "expl": "Detección de anomalías en tus movimientos."
    },
    {
     "id": "15C",
     "ruta": "C",
     "t": "La app de fotos que junta automáticamente las fotos de cada persona",
     "caja": "reconoce",
     "expl": "Reconocimiento facial que agrupa imágenes (ASO, cap. 1)."
    }
   ]
  },
  "M7.1-mision": {
   "id": "M7.1-mision",
   "tipo": "real-o-falso",
   "titulo": "¿Real o falso?",
   "insignia": "Segundo canal",
   "minimo": 18,
   "piezas": [
    {
     "id": "1",
     "ruta": null,
     "t": "SMS: \"Tu envío está retenido. Pagá $90 en este enlace para liberarlo hoy.\"",
     "confiable": false,
     "acciones": [
      "No entrar al enlace; consultar el envío en el sitio oficial escribiendo la dirección",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Urgencia, pago pequeño y enlace inesperado (AG-PH; MI-DF)."
    },
    {
     "id": "2",
     "ruta": null,
     "t": "WhatsApp de un número desconocido con foto de un organismo de salud: \"Para confirmar tus dosis, decime el código de 6 números que te llegó por SMS.\"",
     "confiable": false,
     "acciones": [
      "No dar el código; activar la verificación en dos pasos de WhatsApp",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Es la modalidad que alertó el Ministerio del Interior: ese código es el de tu cuenta (VISH)."
    },
    {
     "id": "3",
     "ruta": null,
     "t": "Correo de tu banco: \"Lanzamos una nueva app. Descargala desde la tienda oficial de tu celular.\" Sin enlaces ni pedido de datos.",
     "confiable": true,
     "acciones": [
      "Igual, buscar la app en la tienda oficial escribiendo el nombre, no desde el correo",
      "Denunciarlo como estafa",
      "Bloquear el contacto sin leer más"
     ],
     "expl": "No pide datos, no apura y no trae enlace. Aun así, el hábito es ir directo a la fuente (AG-PH)."
    },
    {
     "id": "4",
     "ruta": null,
     "t": "Video en redes: una autoridad económica recomienda una plataforma \"con ganancias garantizadas del 30 % mensual\".",
     "confiable": false,
     "acciones": [
      "No entrar ni compartir; verificar en los canales oficiales",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Las autoridades del BCU nunca recomiendan mecanismos de inversión, y las ganancias garantizadas son una señal clásica (BCU; ORSI)."
    },
    {
     "id": "5",
     "ruta": null,
     "t": "Transcripción de un audio de WhatsApp con la voz de un familiar: \"Tuve un accidente, no puedo hablar, transferime ya a esta cuenta y no le digas a nadie.\"",
     "confiable": false,
     "acciones": [
      "Cortar y llamarlo al número de siempre o preguntarle la palabra clave",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Voz conocida, urgencia y pedido de secreto: puede ser una voz clonada (IC3; MI-DF)."
    },
    {
     "id": "6",
     "ruta": null,
     "t": "Llamada: \"Somos de soporte técnico. Para arreglar tu cuenta necesito tu contraseña.\"",
     "confiable": false,
     "acciones": [
      "Cortar; nunca dar la contraseña",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "\"Nadie debe pedirte que reveles contraseñas, PIN, códigos de seguridad\" (AG-PH)."
    },
    {
     "id": "7F",
     "ruta": "F",
     "t": "Correo de la dirección de tu área, sin errores: \"Antes de las 14 h actualizá tu usuario del sistema de expedientes en este enlace.\" El remitente es una dirección externa parecida a la institucional.",
     "confiable": false,
     "acciones": [
      "No usar el enlace; entrar al sistema como siempre y avisar al equipo de informática",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Remitente que no coincide, urgencia y enlace. La buena redacción ya no prueba nada (IC3; AG-PH)."
    },
    {
     "id": "8F",
     "ruta": "F",
     "t": "Videollamada: \"la directora\" pide aprobar hoy un pago urgente a un proveedor nuevo y que no se comente hasta cerrar el trato.",
     "confiable": false,
     "acciones": [
      "Cortar y confirmar con la directora por su número agendado o en persona, siguiendo el protocolo de pagos",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Es el mismo patrón del caso Arup: urgencia, secreto y un cambio de procedimiento (ARUP; MI-DF)."
    },
    {
     "id": "9F",
     "ruta": "F",
     "t": "Mensaje del área de compras por el canal interno habitual: \"Recordatorio: la reunión de cierre de licitación pasó al jueves a las 10 en la sala 2.\"",
     "confiable": true,
     "acciones": [
      "Agendarla; no hace falta verificar más",
      "Denunciarlo como estafa",
      "Bloquear el contacto sin leer más"
     ],
     "expl": "Canal habitual, sin pedido de datos, dinero ni urgencia. No todo es estafa: verificar tiene que ser proporcional."
    },
    {
     "id": "10F",
     "ruta": "F",
     "t": "Correo de un \"proveedor\": \"Cambiamos de banco. A partir de hoy pagá a esta nueva cuenta.\"",
     "confiable": false,
     "acciones": [
      "Confirmar llamando al teléfono que figura en el registro de proveedores, no al del correo",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Un cambio de cuenta bancaria por correo es una de las estafas más comunes en organizaciones (MI-DF: verificación en varios pasos)."
    },
    {
     "id": "11F",
     "ruta": "F",
     "t": "Audio con la voz del intendente pidiendo compartir con urgencia \"un formulario para recibir un bono\" por los grupos de vecinos.",
     "confiable": false,
     "acciones": [
      "No compartir; verificar con comunicación institucional",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Información oficial solo por canales institucionales verificados (ORSI)."
    },
    {
     "id": "12F",
     "ruta": "F",
     "t": "Llamada del \"CERTuy\": \"Detectamos un virus en tu equipo. Instalá este programa de acceso remoto para que lo limpiemos.\"",
     "confiable": false,
     "acciones": [
      "Cortar y avisar al equipo de informática de tu organización",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Los incidentes se gestionan con tu equipo de informática y se reportan al CERTuy por sus canales oficiales. Que te llamen pidiendo acceso remoto es una señal de alerta (CERT)."
    },
    {
     "id": "7C",
     "ruta": "C",
     "t": "Mensaje de un número nuevo: \"Hola, soy tu hijo, se me rompió el celular, este es mi número nuevo. ¿Me pasás plata para una urgencia?\"",
     "confiable": false,
     "acciones": [
      "Llamarlo al número de siempre o preguntarle la palabra clave",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Número nuevo, urgencia y pedido de dinero (MI-PREV; MI-DF)."
    },
    {
     "id": "8C",
     "ruta": "C",
     "t": "Video de una celebridad regalando celulares: \"Solo tenés que pagar el envío con tarjeta en este enlace.\"",
     "confiable": false,
     "acciones": [
      "No entrar ni pagar",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "El FBI advierte sobre imágenes y videos de celebridades generados para promocionar productos falsos (IC3)."
    },
    {
     "id": "9C",
     "ruta": "C",
     "t": "Correo de tu mutualista: \"Tu turno es el martes a las 9. Si no podés asistir, llamá al número de siempre.\" Sin enlaces.",
     "confiable": true,
     "acciones": [
      "Anotar el turno",
      "Denunciarlo como estafa",
      "Bloquear el contacto sin leer más"
     ],
     "expl": "Sin datos, sin pago y sin enlace. Remite a un canal que ya conocés."
    },
    {
     "id": "10C",
     "ruta": "C",
     "t": "Perfil en redes que conociste hace una semana, muy cariñoso, te propone seguir la charla en otra app y después te pide plata para un pasaje.",
     "confiable": false,
     "acciones": [
      "Cortar el contacto y no enviar dinero",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "Relación virtual acelerada que intenta salir de las plataformas oficiales y termina pidiendo dinero (MI-DF; IC3)."
    },
    {
     "id": "11C",
     "ruta": "C",
     "t": "Audio de WhatsApp con la voz de una amiga: \"Te paso el enlace de una votación, entrá con tu número y el código que te llega.\"",
     "confiable": false,
     "acciones": [
      "No dar el código; avisarle a tu amiga por otra vía: su cuenta puede estar robada",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "El código es el de tu WhatsApp, y la voz conocida puede venir de una cuenta robada o clonada (VISH; IC3)."
    },
    {
     "id": "12C",
     "ruta": "C",
     "t": "Publicación de un supuesto \"programa estatal de inversión ciudadana\" con video de una ministra.",
     "confiable": false,
     "acciones": [
      "Verificar en el sitio oficial del ministerio; no entrar al enlace",
      "Hacer lo que pide, porque parece legítimo",
      "Responder en el mismo canal para preguntar si es real"
     ],
     "expl": "El MIEM desmintió un programa así: el video tenía la voz alterada con IA (CARD)."
    }
   ]
  }
 },
 "generado": "desde base-conocimiento/"
};
