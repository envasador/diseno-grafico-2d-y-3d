# UT2 Gráficos y animación 2D

Hasta ahora tu personaje era un dibujo bonito. En esta unidad **le toca ponerse a trabajar**. Un sprite tiene que respetar un tamaño concreto, encajar en una rejilla, exportarse en un formato que el motor entienda y, **sobre todo, moverse**: respirar cuando el jugador suelta el mando, andar cuando se desplaza y atacar cuando pulsa un botón. Y todo eso con tan pocos píxeles que **cada uno cuenta**.

Vamos a trabajar sobre todo con **pixel art**. ¿Por qué? Porque es **el estilo 2D que mejor enseña a tomar decisiones**. Con tan poca resolución **no hay dónde esconderse**: si falla la forma, el color o el timing, se ve.

Si tu juego va a ser dibujado, como *Hollow Knight*, no te saltes nada: casi todo lo que vas a ver sirve igual. Al final de la unidad tienes un apartado de **animación dibujada** con lo que cambia.

Esta unidad desarrolla el **RA3**: diseña elementos gráficos y animaciones en 2D teniendo en cuenta las características de los personajes.

!!! concept "Fase de concept"
    Antes de abrir el editor de pixel art necesitas tener resuelto el diseño de tu personaje a nivel de concept. Para esta unidad prepara:

    - Una hoja de [siluetas](../concept/siluetas.md) a tamaño real de sprite. Lo que funciona a tamaño de ilustración puede ser ilegible a 32 píxeles, así que la comprobación se hace a la escala final.
    - Una [paleta](../concept/color.md) limitada para el personaje, coherente con la del mundo que definiste en tu [biblia de arte](../concept/biblia-de-arte.md).
    - Un [model sheet](../concept/hojas-de-produccion.md#model-sheet) sencillo y una [hoja de poses](../concept/hojas-de-produccion.md#hojas-de-expresiones-y-de-poses) con las poses clave de cada animación. Esas poses serán tus fotogramas clave.
    - Un moodboard de movimiento: capturas o GIFs de animaciones que te gusten, para analizar su timing.

    Todo esto se añade a tu biblia de arte como capítulo de la UT2.

## Apartados

| Apartado | Contenido |
|---|---|
| [UT2.1 El arte 2D en videojuegos](01-arte-2d.md) | Estilos 2D y tipos de animación |
| [UT2.2 Programas para arte 2D](02-programas-pixel-art.md) | Qué herramienta usar y para qué, en pixel art y en animación dibujada |
| [UT2.3 Tamaño de la imagen](03-tamano-de-la-imagen.md) | Resolución, nivel de detalle y dimensiones recomendadas |
| [UT2.4 Herramientas de Pyxel Edit](04-herramientas-pyxel-edit.md) | Crear un documento, herramientas de dibujo, atajos, capas y guardado |
| [UT2.5 Color en pixel art](05-color-en-pixel-art.md) | Matiz, rampas de color con cambio de matiz, esquemas aplicados a un sprite y paletas limitadas |
| [UT2.6 Iluminación y sombreado](06-iluminacion-y-sombreado.md) | Fuente de luz, partes de la luz, tipos de iluminación y errores típicos |
| [UT2.7 Tiles y sprite sheets](07-tiles-y-sprite-sheets.md) | Tilesets, frames y potencias de dos |
| [UT2.8 Principios de animación](08-principios-de-animacion.md) | Fotogramas clave, interpolaciones, timing, squash y stretch |
| [UT2.9 Animación de espera](09-animacion-de-espera.md) | Idle y waiting |
| [UT2.10 Walking cycle](10-walking-cycle.md) | La receta de un ciclo de andar de 6 frames |
| [UT2.11 Animación de ataque](11-animacion-de-ataque.md) | Anticipación, golpe, final y retroceso; easing |
| [UT2.12 Escenarios 2D](12-escenarios-2d.md) | Tilemaps, parallax y perspectiva |
| [UT2.13 Animación dibujada](13-animacion-dibujada.md) | Qué cambia si tu juego se dibuja a mano, con *Hollow Knight* como ejemplo |
