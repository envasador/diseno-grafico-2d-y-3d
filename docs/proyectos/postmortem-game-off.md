# Actividad · Postmortem de arte de la Game Off

Pues ya está. La Game Off cerró el 1 de diciembre y vuestro juego está en itch.io. Seguramente con algún sprite que pedía dos frames más, un menú que se hizo la última noche entre bostezos y un tile que, si te fijas bien, no encaja del todo con el de al lado. Es lo normal. Nadie termina una jam contento con todo.

Ahora viene una parte que mucha gente se salta y que en los estudios tiene hasta nombre: el **postmortem**. Consiste en sentarse con el juego ya entregado, sin prisas, y preguntarse con calma **qué salió bien, qué salió mal y qué haríais distinto la próxima vez**. La revista *Game Developer* lleva años publicando postmortems de juegos comerciales, y si lees alguno te vas a sentir mejor: a los profesionales también se les queda arte fuera y también rehacen el HUD tres días antes de lanzar.

Hoy vamos a hacer el postmortem **solo del arte**, y lo vamos a hacer en una sesión. Primero miraréis vuestro juego, luego el de otro estudio de la clase, y al final cada equipo saldrá con **tres cambios concretos** que haría si tuviera una semana más.

Y para mirar vamos a usar algo que ya conocéis: **los criterios de evaluación del módulo**. Son los mismos con los que se corregirá vuestro Proyecto 1, así que analizar la jam con ellos es la mejor forma de saber dónde estáis antes de que os toque a vosotros.

## Cómo se critica el arte de un juego

Empecemos por lo difícil, que es decir algo útil. "El personaje está guapo" es un comentario muy amable con el que el equipo no puede hacer nada. "Los colores no me gustan", tampoco. Para que una crítica sirva, **tiene que contar lo que ves, por qué pasa y qué harías tú**. Y con una captura delante, porque si no cada uno se imagina una cosa distinta.

Un ejemplo. "El personaje no se ve bien" se queda en opinión. Ahora compáralo con esto: *en el segundo nivel el personaje se pierde sobre el fondo de la cueva (y aquí va la captura, con un círculo rojo alrededor). Sprite y fondo usan marrones muy parecidos de luminosidad, así que la [silueta](../concept/siluetas.md) no se despega del escenario. Aclarando el fondo o poniéndole un contorno oscuro al sprite se arreglaría.* Con eso, el equipo ya sabe qué tocar el lunes.

Hay un par de cosas más que conviene tener en la cabeza. Se critica **la build que se entregó**: si el ataque iba a tener seis frames y tiene dos, hablamos de los dos. Se tiene en cuenta que **es un juego hecho en un mes** por gente que además tenía clase, así que se compara con lo que se podía hacer en ese tiempo. Y se critica **el juego, nunca a las personas**. "El HUD tapa al personaje" vale. "Quien hizo el HUD no tenía ni idea" no vale, y además casi nunca es verdad. Lo más probable es que no le diera tiempo.

## Qué mirar: los criterios de evaluación

Cada apartado de aquí abajo es un criterio de evaluación (o un par de ellos que van juntos), con unas preguntas que te ayudan a mirar. No hace falta contestarlas todas. **Quédate con las dos o tres cosas que más te llamen la atención** de cada criterio y explícalas bien. Si el juego no tiene algo (no hay fondos, o no hay tileset porque cada pantalla es una ilustración), lo dices y pasas al siguiente.

### RA1.f · El estilo artístico

*Se ha valorado qué estilo artístico usar para el juego.*

La pregunta es sencilla: **¿todo parece del mismo juego?** Intenta describir el [estilo](../concept/estilos-artisticos.md) en una frase. Si te cuesta, probablemente al juego también le costaba. Mira si la [paleta](../concept/color.md) se mantiene en todas las pantallas o si hay cosas que parecen traídas de otro sitio. A veces se nota qué parte dibujó cada persona, o qué assets vienen de un pack descargado. Usar un pack está bien, y entonces la pregunta es si se adaptó al resto o se quedó tal cual.

Si el juego es pixel art, revisa también que **todo tenga el mismo tamaño de píxel**. Cuando un sprite se escala al doble y se pone junto a un tile a tamaño original, en la misma pantalla conviven píxeles grandes y pequeños (en la comunidad lo llaman *mixels*). El jugador quizá no sepa decir qué pasa, pero nota que algo chirría. Lo tienes en [tamaño de la imagen](../ut2/03-tamano-de-la-imagen.md).

### RA3.a · Los personajes 2D

*Se han creado personajes 2D partiendo de la descripción y/o boceto inicial del personaje.*

Si tienes el concept del juego a mano, compáralo con el sprite. ¿Se parece al personaje que se diseñó, o por el camino perdió lo que lo hacía reconocible? Luego comprueba que **se ve bien a su tamaño real**, en el juego y sobre sus fondos, que es muy distinto a verlo ampliado en Aseprite. Haz una captura y pásale la prueba de la silueta. Mira también si distingues de un vistazo a los enemigos, los objetos que se recogen y lo que hace daño.

### RA3.c y RA3.d · Las animaciones

*Se ha definido la secuencia de los tipos de movimientos de personajes y objetos del juego. Se han creado animaciones de los movimientos de los personajes.*

Primero, qué animaciones hay y si cubren todo lo que hace el personaje. ¿Tiene un [idle](../ut2/06-animacion-de-espera.md) o se queda congelado como una estatua cuando sueltas el mando? ¿Hay algo que hace y que no tiene animación propia (salta con el sprite de andar, por ejemplo)?

Después, cómo están hechas. ¿El [walking cycle](../ut2/07-walking-cycle.md) va acorde con la velocidad, o el personaje se desliza como si fuera sobre hielo? ¿El [ataque](../ut2/08-animacion-de-ataque.md) tiene anticipación y notas el golpe cuando conecta? ¿Los objetos con los que se interactúa reaccionan de alguna forma? Con los [principios de animación](../ut2/05-principios-de-animacion.md) delante es fácil ver qué funciona y qué falta.

### RA3.e y RA3.f · El tileset y el nivel

*Se han generado conjuntos de patrones. Se han manejado herramientas de creación de niveles 2D mapa de patrones partiendo del conjunto de patrones.*

Fíjate en el [tileset](../ut2/04-tiles-y-sprite-sheets.md). ¿Se ven las costuras entre piezas? ¿Se nota que el mismo tile de hierba se repite doscientas veces, o hay variantes? ¿Hay esquinas y bordes para todos los casos, o hay formas del nivel que se quedan "rotas"?

Y luego el nivel montado. ¿Está organizado en capas, con decoración delante y detrás de lo jugable? Y la prueba de fuego: **¿sabes siempre qué es suelo y qué es decoración?** Si alguna vez saltaste a una plataforma y resultó que era parte del fondo, ya tienes una observación.

### RA3.g · La perspectiva

*Se han aplicado los conceptos de perspectiva.*

Personaje y escenario tienen que estar vistos [desde el mismo sitio](../ut2/09-escenarios-2d.md#primero-la-perspectiva), y no es raro encontrar una caja dibujada desde arriba en un juego de perfil. Comprueba que todo comparte la misma vista (lateral, cenital, tres cuartos o isométrica) y que los objetos tienen una escala coherente con el personaje.

### RA3.h · Los fondos

*Se han diseñado y creado fondos aplicando diferentes técnicas de diseño 2D.*

¿Hay [fondos con parallax](../ut2/09-escenarios-2d.md#fondos-y-parallax) o un fondo plano? Si hay capas, ¿las lejanas tienen menos contraste y se acercan al color del cielo? Y lo más importante: **¿el fondo acompaña o le roba protagonismo a lo jugable?**

### RA2.d y RA2.g · La interfaz y los títulos

*Se han creado composiciones avanzadas. Se han generado fuentes de texto mediante imágenes.*

Aquí entra todo lo que viste en el [anexo de UI/UX](../anexo-ui-ux/index.md). Juega mirando el [HUD](../anexo-ui-ux/02-hud-y-tipos-de-interfaz.md). ¿Se lee bien sin acercarte a la pantalla? ¿Tapa la acción en algún momento? ¿El color es la única pista de algo importante? (eso es un problema de [accesibilidad](../anexo-ui-ux/05-accesibilidad.md)). En los menús, busca alguna de las [leyes de UX](../anexo-ui-ux/03-leyes-de-ux.md), la que cumplen y la que se saltan.

Fíjate en el **título del juego** y en las fuentes. ¿El título está trabajado como imagen, con el estilo del juego, o está escrito con la primera fuente que había? Una fuente por defecto del motor junto a un pixel art muy cuidado canta muchísimo. Y la portada de itch.io también es composición: es lo primero que ve alguien antes de decidir si descarga el juego.

### RA3.b · Las técnicas, de un vistazo

*Se han identificado las diferentes técnicas de diseño artístico estableciendo sus diferencias.*

Este criterio recoge todo lo anterior. Al terminar cada ficha, resume en un par de frases **qué técnica usa el juego** (pixel art, vectorial, dibujado a mano, una mezcla…) y **en qué se diferencia del vuestro**: qué le permitió hacer esa técnica y qué le costó. Es el criterio que se evalúa con esta actividad.

## Cómo se organiza la sesión

Todo se hace hoy, en Figma, en el archivo de tu estudio. La ficha es la misma para vuestro juego y para el de los demás:

| Criterio | Nota (1 a 5) | Lo que ves, por qué pasa y qué harías |
|---|---|---|
| RA1.f · Estilo artístico | | |
| RA3.a · Personajes 2D | | |
| RA3.c y RA3.d · Animaciones | | |
| RA3.e y RA3.f · Tileset y nivel | | |
| RA3.g · Perspectiva | | |
| RA3.h · Fondos | | |
| RA2.d y RA2.g · Interfaz y títulos | | |
| RA3.b · Técnica y diferencias con vuestro juego | | |

### Primero, vuestro juego (en equipo)

Juntaos, abrid la [biblia de arte](../concept/biblia-de-arte.md) (o el concept que hicierais para la jam) y ponedla al lado del juego. Antes de la ficha, apuntad en una tabla corta **cuál era vuestra intención, qué os dio tiempo a hacer y por qué se quedó así**:

| Elemento | Nuestra intención | Lo que nos dio tiempo | Por qué |
|---|---|---|---|
| Personaje | Idle, walk, ataque y salto | Idle y walk | El ataque se nos fue de las manos y la última semana tocó elegir |
| ... | ... | ... | ... |

Después rellenad la ficha de vuestro juego, cada fila con su captura. Si os sale todo con un 5, volved a jugar. Seguro que hay algo.

Aunque es trabajo de equipo, **cada uno pone qué parte del arte hizo**, para que se vea quién ha trabajado en qué. Si no participaste en la jam, haz la ficha de un juego externo que elijas en la [página de entradas](https://itch.io/jam/game-off-2026/entries), uno parecido a lo que haría un equipo de clase.

### Después, el juego de otro estudio (individual)

Te toca un juego de otro estudio de la clase (os lo reparto yo). Juega al menos un nivel o unos diez minutos, **haciendo capturas mientras juegas**, porque volver luego a buscar aquel momento concreto es un rollo. Rellena la ficha y termínala con dos frases: **lo mejor del arte de ese juego y el cambio que más lo mejoraría**. Créeme, esas dos frases son lo que más agradece el equipo que las recibe.

### Para terminar, lo ponemos en común

Cada estudio lee las fichas que le han hecho y, en **tres minutos**, cuenta en qué coinciden con lo que ya había visto, qué le han señalado que no había notado y **los tres cambios de arte** que haría en una versión post-jam, del más importante al menos. Si seguís con este juego en el Proyecto 1 · Arte 2D, esos tres cambios son un punto de partida estupendo.

Si os apetece, podéis dejar un comentario en itch.io a otros juegos de la jam (las votaciones siguen abiertas hasta el 1 de enero). Lo escribís desde vuestra cuenta, con el mismo tono que en clase. A los equipos de una jam les hace mucha ilusión leer algo más elaborado que "nice game".

## Qué tienes que entregar

Al terminar la clase, el archivo de Figma de tu estudio tiene que tener la tabla de intención, la ficha de vuestro juego con los tres cambios y **una página por persona** con la ficha del juego que le tocó analizar. Anota las capturas con flechas, círculos o recuadros que señalen exactamente de qué hablas. Si no, quien lo lea tiene que adivinar a qué te refieres, y suele adivinar mal.

## Cómo se evalúa

Esta actividad cuenta para el criterio **RA3.b**, junto con el resto de prácticas de clase de la UT2. El resto de criterios de la ficha te sirven para mirar, y se evaluarán en vuestro Proyecto 1. La nota sale de la media de estos tres aspectos:

| Aspecto | Excelente | Notable | Adecuado | Insuficiente | No presenta |
|---|---|---|---|---|---|
| **Identificación de técnicas** | Identifica con precisión la técnica de cada juego y establece diferencias claras con la del suyo. | Identifica correctamente la técnica, con alguna diferencia. | Reconoce la técnica principal, con diferencias poco detalladas. | Identificación vaga o con confusiones entre técnicas. | No identifica técnicas. |
| **Análisis por criterios** | Cada fila de la ficha tiene captura anotada, explica por qué pasa con conceptos de los apuntes y propone un cambio concreto y realista. | La mayoría de filas están completas, con propuestas concretas. | Filas correctas, pero a menudo sin explicar por qué pasa o sin propuesta. | Notas sin justificar u opiniones ("me gusta", "está bien"). | No hay ficha. |
| **Postmortem propio** | Compara con honestidad la intención y lo que dio tiempo a hacer, explica las causas y prioriza tres cambios realistas. | Buena comparación y tres cambios razonables. | Comparación correcta pero superficial, o cambios sin priorizar. | Postmortem incompleto o sin relación con el concept del juego. | No presenta el postmortem. |

Si no participaste en la jam, el tercer aspecto se evalúa con la ficha del juego externo.
