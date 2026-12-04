# UT2.4 Herramientas de Pyxel Edit

Ya sabes qué tamaño va a tener tu personaje. Toca abrir el programa y dibujar el primer píxel. La buena noticia es que Pyxel Edit tiene **muy pocas herramientas**, y con cuatro de ellas vas a hacer casi todo el trabajo. La mala es que, si las usas pinchando en los iconos, vas a tardar el doble. Así que desde el primer día **una mano en el ratón y la otra en el teclado**.

En este apartado verás cómo se crea un documento, qué hace cada herramienta, cómo organizar las capas y cómo guardar sin perder nada por el camino.

## Crear un documento

Al crear un documento nuevo, Pyxel Edit no te pregunta directamente por el ancho y el alto del lienzo. Te pide cuatro números: **el ancho y el alto de un tile** (tile width y tile height) y **cuántos tiles caben a lo ancho y a lo alto** (tiles wide y tiles high). El tamaño del lienzo sale de multiplicarlos.

Por ejemplo, si tu personaje cabe en un frame de 32×32 y quieres una tira de cuatro frames, creas un documento con tiles de 32×32, cuatro tiles a lo ancho y uno a lo alto. El lienzo medirá 128×32 píxeles, y la rejilla te marcará dónde empieza y dónde acaba cada frame.

De momento quédate con la idea de que **un tile es la casilla donde cabe tu sprite**. Para qué sirve todo lo demás de la rejilla lo verás con calma en [tiles y sprite sheets](07-tiles-y-sprite-sheets.md). Para tus primeras pruebas, un único tile del tamaño que decidiste en el apartado anterior es más que suficiente.

## La interfaz

La pantalla se reparte en paneles alrededor del lienzo. A la izquierda tienes **las herramientas**, y alrededor la **paleta**, las **capas**, el **tileset** (las piezas guardadas del documento) y los paneles de **animación**. Puedes moverlos y acoplarlos donde te resulte más cómodo.

Hay un panel que merece atención especial: la **previsualización** (preview), una ventana pequeña que muestra la imagen completa. Déjala siempre abierta y a tamaño real. Mientras dibujas con el zoom al 800 %, esa ventanita **te dice la verdad** sobre cómo se ve tu sprite al tamaño al que lo va a ver el jugador.

## Las herramientas de dibujo

**El lápiz (pen)** pinta píxel a píxel con el color principal. Si mantienes **Shift**, dibuja líneas rectas desde el último punto que pintaste, y con **Shift y Ctrl** dibuja líneas isométricas. Para cambiar el tamaño del pincel, mantén **Ctrl y Alt** mientras arrastras. En pixel art vas a usar casi siempre el tamaño de un píxel.

**La goma (eraser)** funciona igual que el lápiz, pero borra. También admite Shift para borrar en línea recta.

**El bote de pintura (bucket)** rellena una zona cerrada con el color principal. Necesita un contorno sin huecos: si hay un solo píxel abierto, el relleno se escapa y te pinta medio lienzo (Ctrl+Z y a buscar el agujero). Con **Ctrl** rellena con transparencia, y con **Shift** el relleno puede pasar de un tile a otro.

**El cuentagotas (color picker)** coge el color de un píxel del lienzo y lo convierte en tu color principal. No hace falta cambiar de herramienta para usarlo: **mantén Alt** con el lápiz activo, haz clic en el color que quieres y suelta. Este gesto lo vas a repetir cientos de veces, así que conviene que se vuelva automático.

**El reemplazador de color (color replacer)** pinta como el lápiz, con una diferencia: **solo cambia los píxeles que tienen el color secundario** y los convierte en el principal. Es perfecto para recolorear una zona sin salirte, por ejemplo cuando cambias un tono de tu paleta y quieres aplicarlo a todo el personaje.

**La selección (selection)** marca una zona rectangular que puedes arrastrar para moverla. Con Shift añades a la selección y con Alt restas. Si arrastras con **Ctrl** transformas la selección, y si arrastras con **Alt** mueves **una copia**. Un doble clic selecciona el tile entero. A su lado está **la varita mágica (magic wand)**, que selecciona exactamente la forma del color en el que haces clic.

**El desplazamiento (offset)** mueve los píxeles dentro de un tile sin afectar a los vecinos, y sin necesidad de seleccionar nada. Es muy útil para recolocar un personaje dentro de su frame.

| Herramienta | Atajo | Para qué la usas |
|---|---|---|
| Lápiz | D | Dibujar píxel a píxel; Shift para líneas rectas |
| Goma | E | Borrar; Shift para borrar en línea recta |
| Bote de pintura | F | Rellenar zonas cerradas; Ctrl para rellenar con transparencia |
| Cuentagotas | Alt (mantener) | Coger un color del lienzo sin cambiar de herramienta |
| Reemplazador de color | K | Cambiar el color secundario por el principal |
| Selección | S | Seleccionar, mover y copiar zonas |
| Varita mágica | W | Seleccionar una forma por su color |
| Desplazamiento | O | Mover los píxeles dentro de un tile |
| Colocar tiles | A | Trabajar con tiles (lo verás en [tiles y sprite sheets](07-tiles-y-sprite-sheets.md)) |

!!! tip "Comprueba tus atajos"
    Los atajos pueden cambiar entre versiones del programa y entre Windows y macOS. Si alguno no te funciona, **deja el ratón quieto sobre el icono** de la herramienta: el recuadro de ayuda que aparece te dice su atajo.

## Color principal y color secundario

Debajo de las herramientas hay dos cuadrados de color. **El principal** es el que usan el lápiz y el bote. **El secundario** sirve de reserva y lo usan herramientas como el reemplazador de color. Con **X** los intercambias, y es muy cómodo para ir saltando entre dos tonos mientras sombreas.

Si haces doble clic en el color principal se abre el selector, donde puedes ajustar el color con sus valores. Lo verás con detalle en [color en pixel art](05-color-en-pixel-art.md).

## Capas

Las capas se añaden con el botón **+** del panel de capas. Cada una tiene su visibilidad, su opacidad y su modo de fusión, y para renombrarla tienes que entrar en su configuración con el **icono del engranaje** (el doble clic no funciona). Pyxel Edit no agrupa capas, así que **ponles nombres claros** desde el principio.

¿Cuántas capas usar? Para un personaje, una organización muy habitual es esta, de abajo arriba:

1. **Boceto**, que ocultas cuando ya no te hace falta.
2. **Color base**, con los colores planos de cada zona.
3. **Sombras y luces**, en una capa aparte por encima del color base.

Separar la luz del color base te permite **corregir el sombreado sin estropear el dibujo**, y lo vas a agradecer en [iluminación y sombreado](06-iluminacion-y-sombreado.md). Eso sí, cuando exportes, lo que llega al motor es la imagen con todas las capas visibles juntas.

## Moverte por el lienzo

Mantén **la barra espaciadora** y arrastra para desplazarte. Con la **rueda del ratón** o con **Z** haces zoom, y con **0** el programa ajusta la imagen a la ventana y la centra. **Ctrl+Z** deshace y **Ctrl+Y** rehace.

Ojo con un detalle: Pyxel Edit **no tiene panel de historial**. Si has deshecho veinte pasos y te arrepientes, no hay forma de ver la lista y volver a un punto concreto. Por eso conviene **guardar versiones** a menudo (`personaje_v1.pyxel`, `personaje_v2.pyxel`…) antes de cambios grandes.

## Guardar y exportar

Pyxel Edit guarda en su propio formato, **.pyxel**, que conserva capas, paleta, tiles y animaciones. Una curiosidad que te puede sacar de un apuro: un archivo .pyxel es en realidad **un ZIP**. Si le cambias la extensión a .zip y lo abres, dentro encontrarás un PNG por cada capa. Si un día el programa no te abre un archivo, por ahí puedes rescatar tu trabajo.

Para usar el dibujo fuera del programa lo **exportas como PNG**. Las opciones para exportar tilesets y animaciones como sprite sheet las verás en [tiles y sprite sheets](07-tiles-y-sprite-sheets.md).

Haz la prueba antes de seguir: dibuja un objeto sencillo de 16×16 (una poción, una llave, una moneda) usando **solo atajos de teclado** para cambiar de herramienta y Alt para coger los colores. Al principio te parecerá más lento. A la tercera ya no querrás volver a pinchar en los iconos.
