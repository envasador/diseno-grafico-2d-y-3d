# Actividad · Postmortem de arte de la Game Off

La Game Off terminó el 1 de diciembre. Treinta días, un tema (**SHIFT**) y un juego subido a itch.io con el reloj en contra, probablemente con algún sprite a medio animar y un menú que se hizo la última noche. Ahora toca la parte que los estudios profesionales nunca se saltan: el **postmortem**.

Un postmortem es la reunión (y el documento que sale de ella) en la que el equipo mira el juego ya terminado y se pregunta **qué salió bien, qué salió mal y qué haría distinto la próxima vez**. Se hace en frío, cuando ya no hay prisa por entregar y se puede mirar el trabajo con un poco de distancia. La revista *Game Developer* lleva décadas publicando postmortems de juegos comerciales, y leerlos es bastante tranquilizador: a los estudios grandes también se les queda arte fuera y también rehacen el HUD tres días antes de salir.

En esta actividad vas a hacer el postmortem **solo del arte**: personajes, escenarios, interfaz y la dirección de arte que lo une todo. Empezarás por el juego de tu estudio, seguirás con los de los otros estudios de la clase y con uno de fuera, y terminarás con **una lista corta de cambios concretos** para una versión post-jam.

Las votaciones de itch.io siguen abiertas hasta el 1 de enero, y una de las categorías que se puntúan es **Graphics**. Si participaste, lo que analices aquí te sirve para votar con criterio en lugar de por intuición.

## Cómo se critica el arte de un juego

Decir que un personaje "está guapo" es muy amable y no le sirve a nadie para mejorar. Decir que "los colores no me gustan", tampoco. En un postmortem **cada observación tiene tres partes**:

1. **Lo que ves**, con una captura que lo demuestre (rodea o señala la zona).
2. **Por qué pasa**, con el concepto de los apuntes que lo explica.
3. **Qué propones**, con un cambio concreto que se pueda hacer.

Mira la diferencia con un ejemplo. "El personaje no se ve bien" es una opinión. Esto otro es una observación de postmortem: *en el segundo nivel el personaje se pierde sobre el fondo de la cueva (captura). Sprite y fondo usan marrones de un valor muy parecido, así que la [silueta](../concept/siluetas.md) no se separa del escenario. Aclarar el fondo o añadir un contorno oscuro al sprite lo resolvería.* Con eso el equipo sabe qué tocar el lunes.

Hay tres normas más que conviene tener claras antes de empezar:

- **Se critica la build entregada**, no lo que el equipo quería hacer. Si el ataque iba a tener seis frames y tiene dos, se analizan los dos.
- **Se tiene en cuenta el contexto.** Es un juego hecho en un mes por un equipo de clase, así que se compara con lo que se podía hacer en ese tiempo.
- **Se critica el juego, nunca a las personas.** "El HUD tapa al personaje" vale. "Quien hizo el HUD no sabía lo que hacía" no vale, y además casi nunca es verdad: lo normal es que no le diera tiempo.

## Los cinco aspectos que vas a analizar

Cada juego se analiza mirando estos cinco aspectos. Para cada uno tienes unas preguntas de partida que te ayudan a mirar. No hace falta contestarlas todas: **busca las dos o tres cosas más importantes** de cada aspecto y explícalas bien.

### Dirección de arte y coherencia

Es lo primero que percibe un jugador y lo último que se suele revisar en una jam. La pregunta de fondo es si **todo parece del mismo juego**.

- ¿Puedes describir el [estilo](../concept/estilos-artisticos.md) del juego en una frase? Si no puedes, probablemente el juego tampoco lo tiene claro.
- ¿La [paleta](../concept/color.md) es coherente en todas las pantallas, o hay elementos que parecen sacados de otro juego?
- ¿Se nota qué assets hizo cada persona, o cuáles vienen de un pack descargado? Si hay assets externos, ¿se han adaptado a la paleta y al tamaño del resto?
- En pixel art, ¿todos los elementos comparten el mismo tamaño de píxel? Un sprite escalado al doble junto a un tile a tamaño original hace que convivan píxeles grandes y pequeños en la misma pantalla (la comunidad lo llama *mixels*), y el ojo lo detecta aunque no sepa explicarlo. Repasa el apartado de [tamaño de la imagen](../ut2/03-tamano-de-la-imagen.md).

### Personajes y animación

- ¿El personaje se lee **a su tamaño real en pantalla**, sobre los fondos reales del juego? Haz la prueba de la silueta con una captura.
- ¿Los enemigos, los objetos que se recogen y los peligros se distinguen entre sí de un vistazo?
- ¿Qué animaciones tiene? ¿Hay [idle](../ut2/06-animacion-de-espera.md), o el personaje se queda congelado cuando sueltas el mando?
- ¿El [walking cycle](../ut2/07-walking-cycle.md) encaja con la velocidad a la que se desplaza el personaje, o patina sobre el suelo?
- ¿El [ataque](../ut2/08-animacion-de-ataque.md) tiene anticipación y peso? ¿Notas el golpe cuando conecta?
- ¿Qué [principios de animación](../ut2/05-principios-de-animacion.md) se aplican bien y cuáles se echan en falta?

### Escenarios

- ¿Personaje y escenario comparten la misma [vista](../ut2/09-escenarios-2d.md#primero-la-perspectiva)? ¿Hay elementos dibujados en otra perspectiva?
- ¿Se ven las costuras del [tileset](../ut2/04-tiles-y-sprite-sheets.md)? ¿Se nota la repetición de un mismo tile?
- ¿Hay [fondos o parallax](../ut2/09-escenarios-2d.md#fondos-y-parallax)? ¿Aportan profundidad o compiten con el primer plano?
- ¿Distingues siempre **qué es suelo jugable y qué es decoración**? Si alguna vez has saltado a una plataforma que resultó ser fondo, ahí tienes una observación.

### Interfaz y HUD

- ¿El [HUD](../anexo-ui-ux/02-hud-y-tipos-de-interfaz.md) se lee bien a tamaño de pantalla real, sin tapar la acción?
- ¿La interfaz sigue el estilo del juego? Una fuente por defecto del motor junto a un pixel art cuidado se nota muchísimo.
- ¿Los menús respetan alguna de las [leyes de UX](../anexo-ui-ux/03-leyes-de-ux.md) que viste? ¿Y cuál se saltan?
- ¿El color es la única pista para algo importante? Revisa la [accesibilidad](../anexo-ui-ux/05-accesibilidad.md).
- La **página de itch.io** (portada, capturas, GIF) también es arte del juego: es lo primero que ve quien decide si lo descarga. ¿Le hace justicia al juego?

### El tema SHIFT en lo visual

En la Game Off se puntúa la interpretación del tema, y el arte puede contarlo tanto como la mecánica. En *Super Mario Bros. Wonder*, cuando coges la flor maravilla, el nivel entero cambia de aspecto, y entiendes que ha pasado algo raro antes de probar los controles.

- ¿El cambio (de estado, de mundo, de perspectiva, de lo que sea que haga vuestro *shift*) **se ve**, o solo se nota jugando?
- ¿Hay una transición visual que acompañe el cambio, o simplemente salta de un estado a otro?
- Si el juego tiene dos estados, ¿se distinguen bien entre sí con una captura de cada uno?

## Desarrollo de la actividad

La actividad tiene tres fases. Las dos primeras las trabajas en Figma, y la tercera es una puesta en común en clase.

### Fase 1. El postmortem de tu estudio

Con tu equipo, reúne la [biblia de arte](../concept/biblia-de-arte.md) o el concept que hicisteis para la jam y ponlo al lado del juego entregado. Lo interesante de un postmortem está justo en esa distancia: **qué se planeó, qué se entregó y por qué cambió**. Recógelo en una tabla como esta:

| Elemento | Lo que planeamos | Lo que entregamos | Por qué cambió |
|---|---|---|---|
| Personaje | Cuatro animaciones | Idle y walk | El ataque se recortó la última semana |
| ... | ... | ... | ... |

Después elige **las tres cosas del arte que mejor salieron y las tres que peor**, cada una con su captura y su explicación siguiendo el formato de observación (lo que ves, por qué pasa, qué propones). Si os cuesta encontrar tres que salieran mal, mirad otra vez con más calma.

Esta fase la hace el equipo, pero **cada persona firma qué parte del arte hizo**, para que se vea quién ha trabajado en qué.

Si no participaste en la jam, sáltate esta fase y analiza un juego externo más en la Fase 2.

### Fase 2. El análisis de otros estudios

De forma individual vas a analizar **tres juegos**:

- **Dos juegos de otros estudios de la clase**, que te asignaré yo para que todos los equipos reciban un número parecido de análisis.
- **Un juego externo de la Game Off**, elegido por ti en la [página de entradas de la jam](https://itch.io/jam/game-off-2026/entries). Busca uno de un tamaño parecido al vuestro (equipo pequeño, misma técnica o mismo motor) antes que el más espectacular de la portada: aprenderás más comparándote con algo que podrías haber hecho.

Juega cada juego al menos hasta completar un nivel o unos diez minutos, haciendo capturas mientras juegas (es mucho más fácil que volver a buscar el momento después). Para cada juego rellena una ficha con los cinco aspectos:

| Aspecto | Nota (1 a 5) | Observación (veo, porque, propongo) |
|---|---|---|
| Dirección de arte y coherencia | | |
| Personajes y animación | | |
| Escenarios | | |
| Interfaz y HUD | | |
| El tema SHIFT en lo visual | | |

Cierra cada ficha con **el punto más fuerte del arte del juego y el cambio que más lo mejoraría**. Esas dos frases son lo que más le va a servir al equipo que lo reciba.

Si quieres, puedes dejar un comentario en la página de itch.io del juego externo con tu análisis resumido. Lo publicas tú, desde tu cuenta, y en el mismo tono constructivo que usas en clase. A los equipos de una jam les encanta recibir comentarios con algo más que "nice game".

### Fase 3. Puesta en común y plan post-jam

Cada estudio recibe las fichas que han hecho sobre su juego y las lee antes de la sesión. En clase, cada equipo tiene **cinco minutos** para contar:

- En qué coinciden las críticas recibidas con su propio postmortem, y qué han visto los demás que el equipo no había visto.
- Con qué crítica no están de acuerdo y por qué (también vale, siempre que se argumente).
- **Los tres cambios de arte** que harían en una versión post-jam, ordenados de más a menos importantes y con una estimación del tiempo que costaría cada uno.

Ese plan de tres cambios es un buen punto de partida si seguís con el juego en el Proyecto 1 · Arte 2D. Si queréis subir una versión post-jam a itch.io, esperad a que terminen las votaciones el 1 de enero.

## Entrega

Entrega un archivo de Figma siguiendo las [normas comunes](index.md#normas-comunes-de-entrega) de los proyectos, con esta estructura:

- **Portada** en una página separada, con tu nombre y el de tu estudio.
- **Página de la Fase 1**, con la tabla de lo planeado y lo entregado, y las tres cosas que salieron mejor y peor (con capturas anotadas).
- **Una página por cada juego analizado en la Fase 2**, con el enlace a su página de itch.io, las capturas anotadas y la ficha completa.
- **Página de la Fase 3**, con el plan de los tres cambios de tu estudio.

Las capturas se anotan dentro de Figma con flechas, círculos o recuadros que señalen exactamente de qué hablas. Una captura sin anotar obliga a quien la lee a adivinar a qué te refieres.

## Evaluación

Esta actividad forma parte de las prácticas de clase con las que se evalúa el criterio **RA3.b**: *se han identificado las diferentes técnicas de diseño artístico estableciendo sus diferencias*. La nota del criterio es la media de estos tres aspectos:

| Aspecto | Excelente | Notable | Adecuado | Insuficiente | No presenta |
|---|---|---|---|---|---|
| **Identificación de técnicas y estilos** | Identifica con precisión el estilo y las técnicas de cada juego, y compara los juegos entre sí estableciendo diferencias claras. | Identifica correctamente el estilo y las técnicas, con alguna comparación entre juegos. | Reconoce el estilo y las técnicas principales, con diferencias poco detalladas. | Identificación vaga o con confusiones entre técnicas. | No identifica estilos ni técnicas. |
| **Calidad de las observaciones** | Todas las observaciones tienen captura anotada, concepto que lo explica y propuesta concreta y realista. | La mayoría de observaciones están completas, con propuestas concretas. | Observaciones correctas, pero a menudo sin concepto o sin propuesta. | Observaciones de opinión ("me gusta", "está bien") sin justificar. | No hay observaciones. |
| **Postmortem propio y plan post-jam** | Compara con honestidad lo planeado y lo entregado, explica las causas y prioriza tres cambios realistas y bien estimados. | Buena comparación y un plan de cambios razonable. | Comparación correcta pero superficial, o plan sin priorizar. | Postmortem incompleto o sin relación con el concept del juego. | No presenta el postmortem. |

Si no participaste en la jam, el tercer aspecto se evalúa con el análisis del juego externo adicional.
