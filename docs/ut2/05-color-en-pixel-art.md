# UT2.5 Color en pixel art

En la fase de concept viste cómo se describe un color, cómo se combinan unos con otros y cómo se monta una paleta (si no lo recuerdas, repasa [color y luz](../concept/color.md) antes de seguir). Todo eso sigue valiendo. Lo que cambia ahora es la escala: **en pixel art trabajas con muy pocos colores y cada uno ocupa un píxel entero**. Un tono mal elegido en una ilustración se pierde entre miles; en un sprite de 32×32 se ve desde el sofá.

En este apartado vas a ver cómo se aplica la teoría básica del color dentro de Pyxel Edit, qué es una rampa de color y por qué las buenas no se limitan a oscurecer, y cómo trabajar con una paleta limitada.

## Color y matiz

En el día a día usamos "color" y "matiz" como si fueran lo mismo, pero conviene separarlos. Cuando dices que algo es **verde** estás nombrando una familia de colores. El **matiz** (hue) es la posición concreta dentro de esa familia: un verde hierba, que tira hacia el amarillo, y un verde acuoso, que tira hacia el azul, son dos matices distintos del mismo color.

En pixel art esa diferencia importa mucho. Con tan pocos colores, **elegir el matiz exacto** es lo que hace que la hierba parezca hierba y no un trozo de plástico verde.

## Las tres propiedades en Pyxel Edit

Al hacer doble clic en el color principal se abre el selector, donde ajustas el color con tres mandos que ya conoces del concept:

- **El matiz (hue)** es el color en sí, su posición en la rueda.
- **La saturación** es lo intenso o lo apagado que es. Al bajarla, el rojo se va volviendo grisáceo.
- **La luminosidad (lightness)** es lo claro o lo oscuro que es, desde casi negro hasta casi blanco.

<figure markdown>
![Escalas de matiz, saturación y luminosidad](../assets/ut2/color-matiz-saturacion-luminosidad.png){ loading=lazy }
<figcaption>Matiz, saturación y luminosidad: los tres mandos con los que se ajusta cualquier color. Material de clase de pixel art con Pyxel Edit. Uso con fines educativos.</figcaption>
</figure>

Cuando un color "no te convence", pregúntate cuál de los tres está fallando. Casi siempre es la saturación (demasiado chillón) o la luminosidad (se confunde con el color de al lado).

## Rampas de color

Para dar volumen a un material (la tela de una camiseta, el metal de una espada, la piel) necesitas varios tonos del mismo color: uno para la sombra, uno base y uno para la luz, como mínimo. Esa secuencia de tonos ordenados de oscuro a claro se llama **rampa de color** (color ramp), y es **la unidad básica con la que se construye una paleta de pixel art**.

La forma más intuitiva de hacer una rampa es quedarte con el mismo matiz y **mover solo la luminosidad**: el rojo, un rojo más oscuro, otro más oscuro todavía… Funciona, pero el resultado se ve **apagado y sucio**, porque las sombras acaban siendo el mismo color mezclado con negro.

La forma que usan los artistas de pixel art es otra: **mover también el matiz**. A medida que el color se oscurece, el matiz gira hacia los colores fríos (azules y morados) y pierde algo de saturación. A medida que se aclara, gira hacia los cálidos (naranjas y amarillos). Esta técnica se conoce como **hue shifting**, y en la imagen la ves con el nombre de sombreado.

<figure markdown>
![Rampa de luminosidad frente a rampa de sombreado con cambio de matiz](../assets/ut2/color-luminosidad-vs-sombreado.png){ loading=lazy }
<figcaption>A la izquierda, una rampa que solo cambia la luminosidad. A la derecha, una rampa de sombreado en la que el matiz se enfría en las sombras y se calienta en las luces. Material de clase de pixel art con Pyxel Edit. Uso con fines educativos.</figcaption>
</figure>

Fíjate en lo que pasa al aplicar cada rampa a un objeto. El cubo de la izquierda está sombreado solo con luminosidad: correcto, pero parece de plástico y su sombra es un agujero negro. El de la derecha usa la rampa con cambio de matiz, y de repente parece que hay **una luz de verdad** en la escena. Es la misma idea de luz cálida y sombra fría que viste en el concept, llevada a cada rampa de tu paleta.

<figure markdown>
![Cubo sombreado con luminosidad y cubo sombreado con cambio de matiz](../assets/ut2/color-cubos-sombreado.png){ loading=lazy }
<figcaption>El mismo cubo sombreado con una rampa de luminosidad y con una rampa de sombreado. Material de clase de pixel art con Pyxel Edit. Uso con fines educativos.</figcaption>
</figure>

Tres consejos para tus rampas:

- **Entre 3 y 5 tonos por material** bastan en un sprite pequeño. Con más, el sprite se llena de ruido.
- **Evita el negro y el blanco puros** dentro de las rampas. Resérvalos, si acaso, para el contorno o para un brillo muy concreto.
- La **saturación más alta** suele estar en los tonos medios, no en los extremos.

## La rueda de colores

La rueda de colores ordena los matices en un círculo, y es la herramienta que usas para decidir qué colores combinan. En la versión clásica tiene tres niveles: los **primarios** (rojo, amarillo y azul), los **secundarios**, que salen de mezclar dos primarios (naranja, verde y morado), y los **terciarios**, que salen de mezclar un primario con un secundario vecino.

<figure markdown>
![Rueda de colores](../assets/ut2/color-rueda-cromatica.png){ loading=lazy }
<figcaption>La rueda de colores. Material de clase de pixel art con Pyxel Edit. Uso con fines educativos.</figcaption>
</figure>

<figure markdown>
![Colores primarios, secundarios y terciarios en la rueda](../assets/ut2/color-primarios-secundarios-terciarios.png){ loading=lazy }
<figcaption>Primarios (1), secundarios (2) y terciarios (3), y de qué mezcla sale cada uno. Material de clase de pixel art con Pyxel Edit. Uso con fines educativos.</figcaption>
</figure>

La rueda también te ayuda con el cambio de matiz de las rampas: cuando oscureces un color, **mira hacia qué lado de la rueda giras**. Lo habitual es moverse hacia el azul o el morado, pero puedes elegir otro color si encaja con la luz de tu juego.

## Esquemas de color aplicados a un sprite

Las combinaciones de colores que viste en el concept (monocromática, análogos, complementarios y tríada) se notan muchísimo en un sprite, porque en tan poco espacio cada color pesa mucho. Mira el mismo personaje coloreado con cada esquema:

<figure markdown>
![El mismo personaje con esquema monocromático, análogo, complementario y triádico](../assets/ut2/color-esquemas.png){ loading=lazy }
<figcaption>El mismo sprite con cuatro esquemas de color. Encima de cada uno, los colores que usa en la rueda. Material de clase de pixel art con Pyxel Edit. Uso con fines educativos.</figcaption>
</figure>

El **monocromático** da mucha unidad, pero el personaje se funde con el fondo: perfecto para un recuerdo o un nivel muy concreto, peligroso para el protagonista. Los **análogos** ya separan un poco las zonas del cuerpo sin romper la armonía. Con los **complementarios** el personaje salta a la vista (el verde de la ropa contra el rojo del fondo). Y la **tríada** es la más viva y la más difícil de controlar.

¿Cuál de los cuatro se lee mejor? Depende del fondo sobre el que se vaya a mover. Por eso **prueba siempre tu personaje sobre los colores del escenario**, no sobre el gris del programa.

## Trabajar con una paleta limitada

En pixel art es habitual empezar el proyecto con **una paleta cerrada** y no salirse de ella. Así todos los sprites del juego comparten colores y el conjunto se ve coherente aunque los haya dibujado gente distinta. Además, limitarte te obliga a decidir: si solo tienes tres verdes, piensas mucho mejor dónde va cada uno.

No hace falta que inventes tu paleta desde cero. En [Lospec](https://lospec.com/palette-list) tienes cientos de paletas probadas, filtrables por número de colores. Algunas muy usadas son **PICO-8** (16 colores), **Endesga 32** y **Endesga 64**. Fíjate en que las buenas paletas ya vienen organizadas en rampas con cambio de matiz.

Para cargar una en Pyxel Edit, descárgala de Lospec en formato **PNG**, ve al menú de color y elige **importar desde imagen** (Import from image…). Los colores aparecerán en el panel de paleta. La paleta **se guarda dentro del archivo .pyxel**, así que si trabajas en equipo, compartid un archivo base con la paleta ya cargada.

Haz la prueba con tu personaje: monta sus rampas con cambio de matiz a partir de una paleta de Lospec y píntalo solo con esos colores. Después compáralo en la previsualización con la versión que tenías: si alguna zona se ve sucia o se confunde con la de al lado, ya sabes qué rampa tienes que revisar.
