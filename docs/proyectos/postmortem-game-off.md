# Actividad · Postmortem de arte de la Game Off

Pues ya está. La Game Off cerró el 1 de diciembre y vuestro juego está en itch.io. Seguramente con algún sprite que pedía dos frames más, un menú que se hizo la última noche entre bostezos y un tile que, si te fijas bien, no encaja del todo con el de al lado. Es lo normal. Nadie termina una jam contento con todo.

Ahora viene una parte que mucha gente se salta y que en los estudios tiene hasta nombre: el **postmortem**. Consiste en sentarse con el juego ya entregado, sin prisas, y preguntarse con calma **qué salió bien, qué salió mal y qué haríais distinto la próxima vez**. La revista *Game Developer* lleva años publicando postmortems de juegos comerciales, y si lees alguno te vas a sentir mejor: a los profesionales también se les queda arte fuera y también rehacen el HUD tres días antes de lanzar.

Nosotros vamos a hacer el postmortem **solo del arte**. Personajes, escenarios, interfaz y eso que lo une todo y que llamamos dirección de arte. Primero miraréis vuestro juego, luego los de los otros estudios de la clase y uno de fuera, y al final cada equipo saldrá con **tres cambios concretos** que haría si tuviera una semana más.

Un detalle: las votaciones de itch.io siguen abiertas hasta el 1 de enero, y una de las categorías es **Graphics**. Si participaste, después de esta actividad vas a votar con bastante más criterio que antes.

## Cómo se critica el arte de un juego

Empecemos por lo difícil, que es decir algo útil. "El personaje está guapo" es un comentario muy amable con el que el equipo no puede hacer nada. "Los colores no me gustan", tampoco. Para que una crítica sirva, **tiene que contar lo que ves, por qué pasa y qué harías tú**. Y con una captura delante, porque si no cada uno se imagina una cosa distinta.

Un ejemplo. "El personaje no se ve bien" se queda en opinión. Ahora compáralo con esto: *en el segundo nivel el personaje se pierde sobre el fondo de la cueva (y aquí va la captura, con un círculo rojo alrededor). Sprite y fondo usan marrones muy parecidos de luminosidad, así que la [silueta](../concept/siluetas.md) no se despega del escenario. Aclarando el fondo o poniéndole un contorno oscuro al sprite se arreglaría.* Con eso, el equipo ya sabe qué tocar el lunes.

Hay un par de cosas más que conviene tener en la cabeza. Se critica **la build que se entregó**, no la que el equipo tenía en la cabeza: si el ataque iba a tener seis frames y tiene dos, hablamos de los dos. Se tiene en cuenta que **es un juego hecho en un mes** por gente que además tenía clase, así que se compara con lo que se podía hacer en ese tiempo. Y se critica **el juego, nunca a las personas**. "El HUD tapa al personaje" vale. "Quien hizo el HUD no tenía ni idea" no vale, y además casi nunca es verdad. Lo más probable es que no le diera tiempo.

## Qué mirar en cada juego

Cuando juegues, fíjate en cinco cosas. Te dejo unas preguntas para cada una, pero no son un formulario: no hace falta contestarlas todas. **Quédate con las dos o tres cosas que más te llamen la atención** y explícalas bien.

### Dirección de arte y coherencia

Esto es lo primero que nota cualquiera que abre el juego, y lo último que se revisa en una jam, cuando ya no queda tiempo. La pregunta es sencilla: **¿todo parece del mismo juego?**

Intenta describir el [estilo](../concept/estilos-artisticos.md) en una frase. Si te cuesta, probablemente al juego también le costaba. Mira si la [paleta](../concept/color.md) se mantiene en todas las pantallas o si hay cosas que parecen traídas de otro sitio. A veces se nota qué parte dibujó cada persona, o qué assets vienen de un pack descargado. Usar un pack no tiene nada de malo, pero entonces la pregunta es si se adaptó al resto o se quedó tal cual.

Si el juego es pixel art, revisa también que **todo tenga el mismo tamaño de píxel**. Cuando un sprite se escala al doble y se pone junto a un tile a tamaño original, en la misma pantalla conviven píxeles grandes y pequeños (en la comunidad lo llaman *mixels*). El jugador quizá no sepa decir qué pasa, pero nota que algo chirría. Lo tienes explicado en [tamaño de la imagen](../ut2/03-tamano-de-la-imagen.md).

### Personajes y animación

Lo primero, comprobar que el personaje **se ve bien a su tamaño real**, en el juego y sobre sus fondos, que no es lo mismo que verlo ampliado en Aseprite. Haz una captura y pásale la prueba de la silueta. Mira también si distingues de un vistazo a los enemigos, los objetos que se recogen y lo que hace daño.

Luego, el movimiento. ¿El personaje tiene un [idle](../ut2/06-animacion-de-espera.md) o se queda congelado como una estatua cuando sueltas el mando? ¿El [walking cycle](../ut2/07-walking-cycle.md) va acorde con la velocidad, o el personaje se desliza como si fuera sobre hielo? ¿El [ataque](../ut2/08-animacion-de-ataque.md) tiene anticipación y notas el golpe cuando conecta? Con los [principios de animación](../ut2/05-principios-de-animacion.md) delante es fácil ver qué funciona y qué falta.

### Escenarios

Empieza por la [perspectiva](../ut2/09-escenarios-2d.md#primero-la-perspectiva): personaje y escenario tienen que estar vistos desde el mismo sitio, y no es raro encontrar una caja dibujada desde arriba en un juego de perfil. Después fíjate en el [tileset](../ut2/04-tiles-y-sprite-sheets.md). ¿Se ven las costuras entre piezas? ¿Se nota que el mismo tile de hierba se repite doscientas veces?

Si hay [fondos con parallax](../ut2/09-escenarios-2d.md#fondos-y-parallax), mira si dan profundidad o si le roban protagonismo a lo que está en primer plano. Y la prueba de fuego: **¿sabes siempre qué es suelo y qué es decoración?** Si alguna vez saltaste a una plataforma y resultó que era parte del fondo, ya tienes una observación.

### Interfaz y HUD

Juega mirando el [HUD](../anexo-ui-ux/02-hud-y-tipos-de-interfaz.md). ¿Se lee bien sin acercarte a la pantalla? ¿Tapa la acción en algún momento? Fíjate también en si la interfaz va con el estilo del juego. Una fuente por defecto del motor junto a un pixel art muy cuidado canta muchísimo.

En los menús, busca alguna de las [leyes de UX](../anexo-ui-ux/03-leyes-de-ux.md) que vimos, la que cumplen y la que se saltan. Comprueba si hay algo importante que solo se entiende por el color, porque ahí hay un problema de [accesibilidad](../anexo-ui-ux/05-accesibilidad.md). Y no te olvides de la **página de itch.io**. La portada, las capturas y el GIF también son arte del juego, y son lo primero que ve alguien antes de decidir si lo descarga. ¿Le hacen justicia?

### El tema SHIFT en lo visual

En la Game Off se puntúa cómo se interpreta el tema, y eso no depende solo de la mecánica. El arte también puede contarlo. Piensa en *Super Mario Bros. Wonder*: coges la flor maravilla, el nivel entero cambia de aspecto, y antes de tocar un botón ya sabes que ha pasado algo raro.

Así que pregúntate si el *shift* de cada juego **se ve**, o si solo te enteras jugando. Si hay un cambio de estado, ¿lo acompaña alguna transición o salta de golpe? Y si el juego tiene dos mundos o dos modos, ¿se distinguen bien poniendo una captura de cada uno al lado de la otra?

## Cómo se organiza la actividad

Va en tres partes. Las dos primeras las hacéis en Figma y la tercera la hacemos en clase, todos juntos.

### Primera parte. El postmortem de vuestro juego

Juntaos como equipo, abrid la [biblia de arte](../concept/biblia-de-arte.md) (o el concept que hicierais para la jam) y ponedla al lado del juego entregado. Lo interesante está justo en la diferencia entre las dos: **cuál era vuestra intención, qué os dio tiempo a hacer y por qué se quedó así**. Apuntadlo en una tabla así:

| Elemento | Nuestra intención | Lo que nos dio tiempo | Por qué |
|---|---|---|---|
| Personaje | Idle, walk, ataque y salto | Idle y walk | El ataque se nos fue de las manos y la última semana tocó elegir |
| ... | ... | ... | ... |

Después elegid **las tres cosas del arte que mejor os salieron y las tres que peor**, cada una con su captura y explicada como vimos antes (lo que se ve, por qué pasa y qué haríais). Si os cuesta encontrar tres que salieran mal, volved a jugar. Están ahí, seguro.

Aunque esta parte es de equipo, **cada uno pone qué parte del arte hizo**, para que se vea quién ha trabajado en qué.

Si no participaste en la jam, no pasa nada: te saltas esta parte y en la siguiente analizas un juego externo más.

### Segunda parte. Los juegos de los demás

Ahora te toca a ti solo. Vas a analizar **tres juegos**: dos de otros estudios de la clase, que os reparto yo para que todos los equipos reciban más o menos los mismos análisis, y uno de fuera que eliges tú en la [página de entradas de la jam](https://itch.io/jam/game-off-2026/entries).

Para el de fuera, un consejo: **busca uno parecido al vuestro** (un equipo pequeño, la misma técnica, el mismo motor) antes que el más espectacular de la portada. Se aprende mucho más comparándose con algo que podrías haber hecho tú.

Juega cada uno al menos hasta terminar un nivel, o unos diez minutos, y **ve haciendo capturas mientras juegas**. Volver después a buscar aquel momento concreto es un rollo. Luego rellena esta ficha:

| Qué miras | Nota (1 a 5) | Lo que ves, por qué pasa y qué harías |
|---|---|---|
| Dirección de arte y coherencia | | |
| Personajes y animación | | |
| Escenarios | | |
| Interfaz y HUD | | |
| El tema SHIFT en lo visual | | |

Y termina cada ficha con dos frases: **lo mejor del arte de ese juego y el cambio que más lo mejoraría**. Créeme, esas dos frases son lo que más agradece el equipo que las recibe.

Si te apetece, puedes dejar un comentario con tu análisis resumido en la página de itch.io del juego de fuera. Lo escribes tú desde tu cuenta, con el mismo tono que en clase. A los equipos de una jam les hace mucha ilusión leer algo más elaborado que "nice game".

### Tercera parte. Lo ponemos en común

Antes de esta sesión, cada estudio lee las fichas que han hecho sobre su juego. En clase, cada equipo tiene **cinco minutos** para contarnos tres cosas. En qué coinciden las críticas con lo que vosotros ya habíais visto, y qué os han señalado que no habíais notado. Con qué no estáis de acuerdo y por qué (también vale discrepar, siempre que lo argumentéis). Y **los tres cambios de arte** que haríais en una versión post-jam, ordenados de más a menos importante y con lo que calculáis que os llevaría cada uno.

Si seguís con este juego en el Proyecto 1 · Arte 2D, esos tres cambios son un punto de partida estupendo. Y si queréis subir una versión mejorada a itch.io, esperad a que acaben las votaciones el 1 de enero.

## Qué tienes que entregar

Un archivo de Figma que siga las [normas comunes](index.md#normas-comunes-de-entrega) de los proyectos. Empieza con una **portada** en una página aparte, con tu nombre y el de tu estudio. Después, **una página para el postmortem de vuestro juego**, con la tabla y las seis capturas comentadas. Luego **una página por cada juego que hayas analizado**, con su enlace de itch.io, las capturas y la ficha. Y por último, **una página con los tres cambios** que presentó tu estudio.

Anota las capturas dentro de Figma con flechas, círculos o recuadros que señalen exactamente de qué hablas. Si no, quien lo lea tiene que adivinar a qué te refieres, y suele adivinar mal.

## Cómo se evalúa

Esta actividad cuenta para el criterio **RA3.b** (*se han identificado las diferentes técnicas de diseño artístico estableciendo sus diferencias*), junto con el resto de prácticas de clase de la UT2. La nota sale de la media de estos tres aspectos:

| Aspecto | Excelente | Notable | Adecuado | Insuficiente | No presenta |
|---|---|---|---|---|---|
| **Identificación de técnicas y estilos** | Identifica con precisión el estilo y las técnicas de cada juego, y compara los juegos entre sí estableciendo diferencias claras. | Identifica correctamente el estilo y las técnicas, con alguna comparación entre juegos. | Reconoce el estilo y las técnicas principales, con diferencias poco detalladas. | Identificación vaga o con confusiones entre técnicas. | No identifica estilos ni técnicas. |
| **Calidad de las observaciones** | Todas las observaciones tienen captura anotada, explican por qué pasa con conceptos de los apuntes y proponen un cambio concreto y realista. | La mayoría de observaciones están completas, con propuestas concretas. | Observaciones correctas, pero a menudo sin explicar por qué pasa o sin propuesta. | Observaciones de opinión ("me gusta", "está bien") sin justificar. | No hay observaciones. |
| **Postmortem propio y plan post-jam** | Compara con honestidad la intención y lo que dio tiempo a hacer, explica las causas y prioriza tres cambios realistas y bien estimados. | Buena comparación y un plan de cambios razonable. | Comparación correcta pero superficial, o plan sin priorizar. | Postmortem incompleto o sin relación con el concept del juego. | No presenta el postmortem. |

Si no participaste en la jam, el tercer aspecto se evalúa con el juego externo de más que analizaste.
