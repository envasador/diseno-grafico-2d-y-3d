# Actividad · Postmortem de arte de la Game Off

La Game Off cerró el 1 de diciembre y vuestro juego ya está en itch.io. Seguramente con algún sprite que pedía dos frames más y un menú hecho la última noche. Es lo normal. Ahora que han pasado unos días, toca mirarlo con calma.

## Qué es un postmortem

Un postmortem es lo que hace un estudio cuando termina un juego: se sienta con él ya entregado y se pregunta **qué salió bien, qué salió mal y qué haría distinto la próxima vez**. Se hace en frío, sin prisas y sin buscar culpables. Los estudios profesionales lo hacen siempre, y muchos lo publican: si lees alguno verás que a ellos también se les queda arte fuera.

Nosotros vamos a hacer el postmortem **solo del arte**: personajes, escenarios, animaciones e interfaz.

## Por qué lo hacemos

Porque **se aprende muchísimo mirando con atención lo que ya está hecho**, el vuestro y el de los demás. Cuando estás dentro de una jam no hay tiempo para pararse a pensar. Ahora sí.

Y lo vamos a hacer con **los criterios de evaluación** de lo que llevamos de curso: el concept, la ilustración y la interfaz, y el arranque del arte 2D. Así repasáis lo que ya sabéis aplicándolo a un juego de verdad, y empezáis a mirar con otros ojos lo que vamos a ver en la UT2.

## Qué tienes que hacer

Vas a rellenar **dos fichas**. Las dos tienen la misma tabla, pero cada una es de un juego distinto:

| | Ficha A | Ficha B |
|---|---|---|
| **Qué juego** | El vuestro | El de otro estudio (os lo reparto yo) |
| **Quién la hace** | El equipo | Tú solo |
| **Qué lleva además de la tabla** | Qué queríais hacer, qué os dio tiempo y por qué, y vuestros tres cambios | Lo mejor de su arte y el cambio que más lo mejoraría |

Todo se hace en una sesión de clase, en el archivo de Figma de tu estudio, en tres pasos.

**1. Ficha A, en equipo.** Poned la biblia de arte (o el concept de la jam) al lado del juego y apuntad **qué queríais hacer, qué os dio tiempo y por qué**. Después rellenad la tabla con vuestro juego. Cada uno indica qué parte del arte hizo.

**2. Ficha B, individual.** Juega unos diez minutos el juego que te ha tocado, haciendo capturas, y rellena la tabla. Termínala con dos frases: **lo mejor de su arte y el cambio que más lo mejoraría**.

**3. Puesta en común.** Cada estudio lee las fichas B que le han hecho y cuenta en tres minutos **los tres cambios de arte** que haría si tuviera una semana más. Esos tres cambios se apuntan al final de vuestra ficha A.

### La tabla de las fichas

Una fila por criterio. En cada una, una nota del 1 al 5 para el juego y una observación con su captura.

| Criterio | Qué miras                                                                                          |
|---|----------------------------------------------------------------------------------------------------|
| **RA1.c** Se han aplicado las técnicas para el desarrollo del arte. | ¿El personaje se distingue del fondo? ¿El color ayuda a saber qué es importante o peligroso?       |
| **RA1.d** Se han diseñado personajes y objetos. | ¿Se reconoce al personaje? ¿Distingues de un vistazo enemigos, objetos y peligros?                 |
| **RA1.e** Se han diseñado fondos y escenarios. | ¿El escenario sitúa al personaje en su mundo? ¿Distingues lo que es suelo de lo que es decoración? |
| **RA1.f** Se ha valorado qué estilo artístico usar para el juego. | ¿Todo parece del mismo juego? ¿Puedes describir el estilo en una frase?                            |
| **RA2.d** Se han creado composiciones avanzadas. | ¿El HUD y los menús se leen bien? ¿Tapan la acción en algún momento?                               |
| **RA2.f** Se ha definido la escala y optimización de las imágenes. | ¿Todo se ve nítido a pantalla completa? ¿Hay elementos a una escala que no casa con el resto?      |
| **RA2.g** Se han generado fuentes de texto mediante imágenes. | ¿El título está trabajado como imagen, con el estilo del juego? ¿Las fuentes encajan?              |
| **RA3.b** Se han identificado las diferentes técnicas de diseño artístico estableciendo sus diferencias. | ¿Qué técnica usa el juego y en qué se diferencia de las otras?                                     |
| **RA3.c** Se ha definido la secuencia de los tipos de movimientos de personajes y objetos del juego. | ¿Qué hace el personaje? ¿Qué animaciones tiene y cuáles echas en falta?                            |

Si el juego no tiene algo (no hay título trabajado, por ejemplo), lo dices y pasas a la fila siguiente.

### Cómo escribir una observación

Si en la ficha pones solo "el personaje está guapo" o "no me gustan los colores", el equipo no sabe qué tiene que cambiar. Por eso cada observación tiene que decir **lo que ves, por qué pasa y qué harías**. Por ejemplo: *el personaje se pierde sobre el fondo de la cueva (captura). Los dos son marrones muy parecidos, así que la [silueta](../concept/siluetas.md) no se despega. Aclarando el fondo o poniéndole un contorno oscuro se arreglaría.*

Y recuerda: se critica el juego, nunca a las personas, y se tiene en cuenta que se hizo en un mes.

### Según la técnica del juego

Ya viste en la [introducción de la UT2](../ut2/01-arte-2d.md) que hay varias formas de hacer arte 2D. En los juegos de clase hay tres: **pixel art, arte dibujado y 2.5D con 3D**. La tabla es la misma para todos, pero cada técnica tiene sus problemas típicos, y conviene saber dónde mirar.

#### Si es pixel art

Fíjate en que **todo tenga el mismo tamaño de píxel**. Cuando un sprite se agranda al doble y se pone junto a otro elemento a tamaño original, en la misma pantalla conviven píxeles grandes y pequeños (en la comunidad lo llaman *mixels*), y el ojo nota que algo chirría aunque no sepa decir qué. Mira también si los píxeles se ven nítidos o borrosos cuando el juego se pone a pantalla completa. Las dos cosas van en la fila de la escala.

#### Si es dibujado

Aquí el equivalente al tamaño de píxel es **el trazo**: ¿todos los elementos tienen el mismo grosor de línea y el mismo acabado, o hay dibujos finos junto a otros con líneas gordas? Mira si alguna ilustración se ve borrosa porque se dibujó pequeña y se agrandó en el motor. Y en las animaciones, fíjate en si el personaje cambia de un dibujo a otro (un brazo que crece, una cara que se mueve de sitio), algo muy típico cuando se dibuja cada frame a mano.

#### Si es 2.5D con 3D

Un juego 2.5D mezcla 2D y 3D. Puede verse de lado pero tener todo modelado en 3D (como *Donkey Kong Country: Tropical Freeze*), o tener personajes 2D, en pixel art o dibujados, moviéndose por un escenario 3D (como *Octopath Traveler* o *Paper Mario*). En algunas filas cambia lo que hay que mirar:

| Criterio | Qué miras en un 2.5D |
|---|---|
| RA1.f · Estilo | ¿El 2D y el 3D parecen del mismo juego? ¿La luz del escenario afecta también a los personajes, o se ven pegados encima? |
| RA1.d · Personajes y objetos | ¿El personaje se lee bien cuando la cámara se aleja o gira? |
| RA1.e · Escenarios | ¿Se entiende la profundidad? ¿Calculas bien dónde vas a caer en un salto? ¿Hay objetos delante que tapan la acción? |
| RA2.f · Escala | ¿Los personajes 2D se ven con la misma nitidez que el escenario 3D? |
| RA3.c · Movimientos | Si los personajes son 2D, ¿tienen dibujos para varias direcciones o solo de perfil? ¿Se nota cuando giran? |
| RA3.b · Técnica 2D | ¿Qué le permitió el 3D que vuestro juego no tiene (cámara que se mueve, luz, profundidad)? ¿Qué le costó? |

En un 2.5D, **fíjate sobre todo en si el 2D y el 3D casan entre sí y en la profundidad**. Es donde estos juegos aciertan o fallan.

## Entrega

Las dos fichas se entregan en **la tarea de Moodle**, que estará abierta la semana que viene con su fecha y hora de entrega. Sube el enlace al archivo de Figma de tu estudio, compartido conmigo **en modo editor**, y comprueba que están tu ficha A (la del equipo) y tu ficha B. Aunque la ficha A sea de equipo, **cada persona la sube en su propia tarea**, igual que en el resto de [entregas del módulo](index.md#normas-comunes-de-entrega).

## Cómo se evalúa

**Cada fila de la tabla cuenta para su criterio de evaluación.** La nota de cada criterio sale de tus dos fichas: la A, que hacéis en equipo, y la B, que haces tú solo. Se evalúa tu análisis: una observación muy buena sobre un juego con problemas vale tanto como una sobre un juego precioso.

Cada observación se valora así:

| Nivel | Cómo es la observación |
|---|---|
| Excelente | Tiene captura anotada, explica por qué pasa con lo que hemos visto en clase y propone un cambio concreto y realista. |
| Notable | Tiene captura y una explicación correcta, pero la propuesta es poco concreta. |
| Adecuado | Describe lo que se ve con su captura, pero no explica por qué pasa o no propone nada. |
| Insuficiente | Es una opinión sin justificar ("me gusta", "está bien"). |
| No presenta | La fila está vacía sin explicar por qué. |

La parte de qué queríais hacer y qué os dio tiempo, y vuestros tres cambios, son **requisito de la ficha A**: sin ellos, la ficha A no se corrige.
