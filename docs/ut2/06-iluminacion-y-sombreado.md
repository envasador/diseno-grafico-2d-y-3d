# UT2.6 Iluminación y sombreado

Un sprite pintado solo con colores planos parece una pegatina. Se entiende, pero no tiene peso, y en cuanto lo pones sobre un escenario con algo de ambiente, desentona. El sombreado es lo que le da **volumen**, lo que le dice al jugador **de dónde viene la luz** y lo que **separa al personaje del fondo**.

En pixel art, además, cada píxel de sombra es una decisión. No hay pinceles suaves que lo disimulen: si una sombra está en el sitio equivocado, se ve. En este apartado verás cómo decidir la luz antes de sombrear, qué tipos de iluminación existen y cómo trabajar el sombreado en Pyxel Edit sin caer en los errores de siempre.

## Primero, la fuente de luz

Antes de pintar una sola sombra, **decide de dónde viene la luz**. Parece obvio, pero es el error más común: se sombrea cada zona "como queda bien" y al final cada parte del personaje está iluminada por un sol distinto.

Y esa decisión afecta a todo el proyecto: **la luz tiene que venir del mismo sitio en todo el juego**. Si tu personaje está iluminado desde la izquierda y los tiles del escenario desde la derecha, el jugador no sabrá decir qué pasa, pero notará que algo no encaja. También tiene que mantenerse en **todos los frames** de una animación. Si la sombra cambia de lado entre un frame y el siguiente, el personaje parpadea.

La convención más extendida en pixel art es **una luz que llega en diagonal desde arriba**, normalmente por la izquierda o por la derecha. Ilumina la cabeza y los hombros, deja en sombra la parte baja y el lado contrario, y hace que las formas se lean con mucha claridad.

## Las partes de la luz sobre un volumen

Cuando la luz toca un objeto, aparecen siempre las mismas zonas, y conviene saber nombrarlas:

- **La luz** es la zona que mira hacia la fuente de luz. Se pinta con los tonos claros de la rampa.
- **El tono base** es el color propio del material, en las zonas que reciben luz de lado.
- **La sombra propia** es la parte del objeto que da la espalda a la luz.
- **La sombra proyectada** es la que el objeto tira sobre otra superficie, como la mancha oscura bajo los pies del personaje. Es la que lo **planta en el suelo**.
- **El brillo** (highlight) es el punto más claro, donde la luz rebota directamente hacia el ojo. En materiales brillantes como el metal es muy marcado; en la tela, casi no existe.

Fíjate en el personaje de la imagen. En el centro tienes la capa de luces sola: unos pocos píxeles claros en el pelo, los hombros, el filo de la espada y la parte delantera de las piernas. Parecen poca cosa, pero al ponerlos sobre el color base el personaje gana volumen de inmediato.

<figure markdown>
![Personaje con color base, capa de luces y resultado final](../assets/ut2/sombreado-personaje.png){ loading=lazy }
<figcaption>Color base, capa de luces sola y resultado final. Las luces van en su propia capa. Material de clase de pixel art con Pyxel Edit. Uso con fines educativos.</figcaption>
</figure>

## Tipos de iluminación

Además de dar volumen, la dirección de la luz **cuenta cosas**. El mismo personaje cambia de carácter según desde dónde lo ilumines.

**Diagonal.** Es la iluminación de referencia de la que acabas de leer. Se lee con claridad, da volumen y es la que deberías usar por defecto para los sprites de tu juego.

**Cenital.** La luz cae justo desde arriba, como un foco de escenario o el sol de mediodía. Ilumina la cabeza y los hombros y deja en sombra todo lo demás, con la sombra proyectada recogida bajo los pies. Transmite calor, exposición o protagonismo, y se usa mucho en interiores con lámparas.

**Desde abajo.** La luz viene del suelo: una hoguera, lava, una linterna bajo la barbilla. Ilumina zonas que normalmente están en sombra (la barbilla, la parte inferior de los brazos) y por eso **resulta inquietante**. Es un clásico de las escenas de terror y de los villanos.

<figure markdown>
![El mismo personaje con iluminación diagonal, cenital y desde abajo](../assets/ut2/iluminacion-diagonal-cenital-abajo.png){ loading=lazy }
<figcaption>Iluminación diagonal, cenital y desde abajo sobre el mismo personaje. Material de clase de pixel art con Pyxel Edit. Uso con fines educativos.</figcaption>
</figure>

**Contraluz.** La fuente de luz está detrás del personaje, así que lo que ves de él es casi una **silueta oscura** recortada sobre un fondo luminoso. Es muy dramática y funciona genial en momentos concretos: la llegada de un jefe final o una cinemática. Juegos como *Limbo* construyen todo su estilo con esta idea. Aquí la [silueta](../concept/siluetas.md) de tu personaje se pone a prueba de verdad, porque es lo único que se ve.

**Luz de borde** (rim light). Una luz trasera o lateral que dibuja **una línea fina de color** en el contorno del personaje. Sirve sobre todo para **separarlo de un fondo oscuro**, y por eso la ves tanto en juegos de acción con escenarios nocturnos o cuevas. Suele tener un color distinto al de la luz principal (en la imagen, azul), lo que conecta con lo que viste en el concept sobre usar dos fuentes de luz complementarias.

<figure markdown>
![El mismo personaje a contraluz y con luz de borde](../assets/ut2/iluminacion-contraluz-borde.png){ loading=lazy }
<figcaption>Contraluz y luz de borde: dos formas de iluminar desde detrás. Material de clase de pixel art con Pyxel Edit. Uso con fines educativos.</figcaption>
</figure>

Para los sprites jugables de tu juego, quédate con la diagonal. Los demás tipos guárdalos para **escenas, niveles o momentos concretos** en los que quieras cambiar la atmósfera, y recuerda que el resto del escenario tiene que estar iluminado igual.

## Cómo sombrear en Pyxel Edit

Un orden de trabajo que funciona:

1. **Pinta el color base** de cada zona con el tono medio de su rampa, en su propia capa.
2. **Crea una capa encima** para las sombras y las luces. Así puedes ocultarla y comparar, o rehacerla sin tocar el dibujo.
3. **Pinta las sombras** con los tonos oscuros de la rampa, siguiendo la dirección de la luz que has decidido.
4. **Añade las luces** y, al final, los brillos. Pocos y bien colocados.
5. **Comprueba el resultado en la previsualización** a tamaño real.

Un aviso importante: **sombrea con los colores de tu paleta, nunca bajando la opacidad de una capa negra**. Una capa semitransparente encima del dibujo crea colores nuevos que no están en tu paleta, apagados y grisáceos, y rompe todo el trabajo que hiciste con las rampas de [color en pixel art](05-color-en-pixel-art.md). Coge el tono oscuro de la rampa con Alt y píntalo.

## Errores típicos

Hay dos errores tan habituales que tienen nombre propio.

El primero es el **sombreado almohada** (pillow shading): oscurecer todo el borde del objeto y dejar el centro claro, como si la luz viniera directamente desde el ojo del jugador. El resultado parece un cojín inflado, plano y sin dirección. Si al mirar tu sprite no sabrías decir de dónde viene la luz, probablemente lo estás haciendo.

El segundo es el **banding**: colocar los tonos de la rampa en franjas paralelas que siguen exactamente el contorno o forman escalones del mismo tamaño. El ojo detecta esas líneas al momento y se ve la rejilla de píxeles. Se arregla rompiendo las franjas: haciendo unas más anchas que otras y siguiendo la forma del volumen en lugar de la del contorno.

Y otros tres que también verás mucho: **demasiados tonos** (el sprite se llena de ruido), **sombras negras** (vuelve a las rampas con cambio de matiz) y **luces que cambian entre frames** de una animación.

## Para seguir aprendiendo: el dithering

Cuando necesitas pasar de un tono a otro y no tienes un color intermedio en la paleta, existe una técnica clásica: el **dithering**, que mezcla dos colores con un patrón de píxeles (por ejemplo, en damero) para que de lejos parezca un tono intermedio. Es muy útil en cielos y fondos grandes, y peligroso en sprites pequeños, donde suele ensuciar más que ayudar.

Tienes una explicación muy completa, con ejemplos de cuándo funciona y cuándo no, en [Dithering for pixel artists](https://pixelparmesan.com/blog/dithering-for-pixel-artists), de Pixel Parmesan.

Haz la prueba con tu personaje: elige una dirección de luz, sombréalo en una capa aparte y después duplica el archivo y prueba **una de las otras iluminaciones**. Compara las dos versiones sobre un fondo del color de tu escenario. Verás que el dibujo es el mismo, pero el personaje cuenta otra cosa.
