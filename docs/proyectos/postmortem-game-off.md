# Actividad · Postmortem de arte de la Game Off

La Game Off cerró el 1 de diciembre y vuestro juego ya está en itch.io. Seguramente con algún sprite que pedía dos frames más y un menú hecho la última noche. Es lo normal. Hoy vamos a mirarlo con calma.

## Qué es un postmortem

Un postmortem es lo que hace un estudio cuando termina un juego: se sienta con él ya entregado y se pregunta **qué salió bien, qué salió mal y qué haría distinto la próxima vez**. Se hace en frío, sin prisas y sin buscar culpables. Los estudios profesionales lo hacen siempre, y muchos lo publican: si lees alguno verás que a ellos también se les queda arte fuera.

Nosotros vamos a hacer el postmortem **solo del arte**: personajes, animaciones, escenarios e interfaz.

## Por qué lo hacemos

Porque **se aprende muchísimo mirando con atención lo que ya está hecho**, el vuestro y el de los demás. Cuando estás dentro de una jam no hay tiempo para pararse a pensar. Ahora sí.

Y lo vamos a hacer con **los criterios de evaluación del Proyecto 1**. Así, cuando os toque producir vuestro arte 2D, ya sabréis qué se os va a pedir y qué aspecto tiene cuando algo falla.

## Qué tienes que hacer

Todo se hace hoy, en el archivo de Figma de tu estudio, en tres pasos.

**1. Vuestro juego, en equipo.** Poned la biblia de arte (o el concept de la jam) al lado del juego y apuntad **qué queríais hacer, qué os dio tiempo y por qué**. Después rellenad la ficha de vuestro juego. Cada uno indica qué parte del arte hizo.

**2. El juego de otro estudio, individual.** Te toca un juego de otro equipo (os lo reparto yo). Juégalo unos diez minutos haciendo capturas y rellena su ficha. Termínala con dos frases: **lo mejor de su arte y el cambio que más lo mejoraría**.

**3. Puesta en común.** Cada estudio lee las fichas que le han hecho y cuenta en tres minutos **los tres cambios de arte** que haría si tuviera una semana más.

Si no participaste en la jam, en el primer paso analizas un juego de la [página de la jam](https://itch.io/jam/game-off-2026/entries) que se parezca a lo que haría un equipo de clase.

### La ficha

Una fila por criterio. Para cada uno, una nota del 1 al 5 y una observación con su captura.

| Criterio | Qué miras |
|---|---|
| RA1.f · Estilo | ¿Todo parece del mismo juego? ¿La paleta se mantiene en todas las pantallas? |
| RA3.a · Personajes | ¿El personaje se lee bien a su tamaño real y sobre sus fondos? |
| RA3.c y RA3.d · Animaciones | ¿Qué animaciones hay, cuáles faltan y cómo están hechas? |
| RA3.e y RA3.f · Tileset y nivel | ¿Se notan costuras o repeticiones? ¿Distingues lo jugable de la decoración? |
| RA3.g · Perspectiva | ¿Personaje y escenario se ven desde el mismo sitio? |
| RA3.h · Fondos | ¿El fondo da profundidad sin quitarle protagonismo a lo jugable? |
| RA2.d y RA2.g · Interfaz y título | ¿El HUD y los menús se leen bien? ¿El título tiene el estilo del juego? |
| RA3.b · Técnica | ¿Qué técnica usa el juego y en qué se diferencia de la vuestra? |

Si el juego no tiene algo (no hay fondos, por ejemplo), lo dices y pasas a la fila siguiente.

### Según la técnica del juego

En los juegos de clase hay tres técnicas: **pixel art, arte dibujado y 2.5D con 3D**. La ficha es la misma para todos, pero cada técnica tiene sus problemas típicos, y conviene saber dónde mirar.

#### Si es pixel art

Fíjate en que **todo tenga el mismo tamaño de píxel**. Cuando un sprite se escala al doble y se pone junto a un tile a tamaño original, en la misma pantalla conviven píxeles grandes y pequeños (en la comunidad lo llaman *mixels*), y el ojo nota que algo chirría aunque no sepa decir qué. Mira también si los píxeles se ven nítidos o borrosos cuando el juego escala la imagen a pantalla completa, y si la paleta es limitada de verdad o se ha colado algún degradado. Lo tienes en [tamaño de la imagen](../ut2/03-tamano-de-la-imagen.md).

#### Si es dibujado

Aquí el equivalente al tamaño de píxel es **el trazo**: ¿todos los elementos tienen el mismo grosor de línea y el mismo acabado, o hay dibujos finos junto a otros con líneas gordas? Mira si alguna ilustración se ve borrosa o pixelada porque se dibujó pequeña y se agrandó en el motor. En las animaciones, fíjate en si [el personaje cambia de un frame a otro](../ut2/10-animacion-dibujada.md#que-el-personaje-no-cambie-de-un-frame-a-otro) (un brazo que crece, una cara que se mueve de sitio) y en si se nota que hay pocos dibujos. Y comprueba si el diseño tenía tanto detalle que no hubo tiempo de animarlo. Todo esto lo viste en [animación dibujada](../ut2/10-animacion-dibujada.md).

#### Si es 2.5D con 3D

Un juego 2.5D mezcla 2D y 3D. Puede verse de lado pero tener todo modelado en 3D (como *Donkey Kong Country: Tropical Freeze*), o tener personajes 2D, en pixel art o dibujados, moviéndose por un escenario 3D (como *Octopath Traveler* o *Paper Mario*). En algunas filas de la ficha cambia lo que hay que mirar:

| Criterio | Qué miras en un 2.5D |
|---|---|
| RA1.f · Estilo | ¿El 2D y el 3D parecen del mismo juego? ¿La luz del escenario afecta también a los sprites, o se ven pegados encima? |
| RA3.a · Personajes | ¿El personaje se lee bien cuando la cámara se aleja o gira? |
| RA3.c y RA3.d · Animaciones | Si son sprites, ¿tienen varias direcciones o solo perfil? ¿Se nota cuando el personaje gira? |
| RA3.e y RA3.f · Nivel | Si el nivel está hecho con piezas 3D, ¿encajan entre sí? ¿Se repiten mucho? ¿Distingues lo que está en el plano de juego de lo que está delante o detrás? |
| RA3.g · Perspectiva | ¿Se entiende la profundidad? ¿Calculas bien dónde vas a caer en un salto? ¿Los sprites se ven de canto en algún momento? |
| RA3.h · Fondos | ¿Las capas lejanas pierden contraste como en un fondo pintado? ¿Hay objetos en primer plano que tapan la acción? |
| RA3.b · Técnica | ¿Qué le permitió el 3D que vuestro juego no tiene (cámara que se mueve, luz, profundidad)? ¿Qué le costó? |

En un 2.5D, **fíjate sobre todo en si el 2D y el 3D casan entre sí y en la perspectiva**. Es donde estos juegos aciertan o fallan.

### Cómo escribir una observación

"El personaje está guapo" es muy amable, pero no le sirve a nadie. Cada observación tiene que decir **lo que ves, por qué pasa y qué harías**. Por ejemplo: *el personaje se pierde sobre el fondo de la cueva (captura). Los dos son marrones muy parecidos, así que la [silueta](../concept/siluetas.md) no se despega. Aclarando el fondo o poniéndole un contorno oscuro se arreglaría.*

Y recuerda: se critica el juego, nunca a las personas, y se tiene en cuenta que se hizo en un mes.

## Cómo se evalúa

Esta actividad cuenta para el criterio **RA3.b** (*se han identificado las diferentes técnicas de diseño artístico estableciendo sus diferencias*). Me fijaré en tres cosas: que identifiques bien la técnica de cada juego y la compares con la vuestra, que las observaciones de la ficha tengan captura, explicación y propuesta, y que el postmortem de vuestro juego sea honesto y termine en tres cambios realistas.
