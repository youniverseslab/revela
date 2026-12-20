# Revela · editor de fotos

Editor de fotos que funciona entero en el navegador: `index.html` con su CSS en `css/` y su JavaScript en `js/`. No usa servidor, no necesita compilar nada y no tiene dependencias que instalar. Mezcla la idea de capas de Photoshop con los ajustes y presets de Lightroom y el etalonaje de DaVinci Resolve, pero con un uso más sencillo. Incluye también un generador de portadas y carteles.

- **Web publicada:** https://youniverseslab.github.io/revela
- **Repositorio:** https://github.com/youniverseslab/revela (rama `main`, GitHub Pages sirve `index.html` desde la raíz)
- **Idioma de la interfaz:** español

---

## Comprobación automática

En cada subida, GitHub ejecuta `node scripts/comprobar.mjs` (`.github/workflows/comprobar.yml`). Revisa que el JavaScript no tenga errores de sintaxis (también el de dentro de los HTML), que los JSON se puedan leer y que existan los archivos a los que apuntan los HTML, los CSS, el manifest y la lista del service worker. Si algo falla, la subida sale con una ✗ roja y llega un correo. Se puede lanzar a mano antes de subir. Es el mismo script en todas las apps del Lab que lo usan.

## Para otro chat o asistente que retome este proyecto

Lee esto antes de tocar el código. Lee también el `CONTEXTO.md` del repositorio privado `youniverseslab/projects-datos` (cómo se trabaja en YOUNIVERSES Lab) y, al terminar, actualiza la ficha de Revela en PROjects (estado y siguiente paso).

1. **Archivos** (separados el 16/12/2026 sin cambiar nada de cómo se ve ni de cómo funciona):
   - `index.html`: solo la estructura de la página y la lista de estilos y scripts.
   - `css/`: `base` (colores y tema), `estructura` (cabecera, botones, herramientas y paneles), `controles` (controles del panel) y `lienzo` (lienzo, tira, capas, avisos y móvil), en ese orden.
   - `js/`: un archivo por función, que se cargan en este orden: `utilidades`, `catalogo` (proporciones, tipografías, texturas, marcos y estilos `FP`/`LOOKS`), `estado`, `historial`, `revelado` (`develop`, `lookParams`), `texturas`, `efectos` (`overlays`), `marcos` (`framed`, `frameGeo`), `capas` (`render`), `paleta`, `plantillas`, `generador` (`KINDS`, `PAIRS`, `SCH`, `ARCH`, `genDesign`), `interfaz` (`syncAll`, `showTab`), `lienzo` (`req`, `draw`), `eventos` (`act` y atajos), `importar`, `exportar`, `ejemplo` e `inicio`.
   - Son scripts normales que comparten las variables, no módulos `import`/`export`: así se sigue abriendo con doble clic en `index.html`, sin servidor. **El orden importa:** `inicio.js` va siempre el último, porque arranca la app y lanza lo que va por detrás (ajuste al cambiar el tamaño, carga de tipografías). Un archivo nuevo se añade antes de `inicio.js`.
2. **No hay framework ni proceso de compilación.** Todo es JavaScript sin librerías y Canvas 2D. No carga nada de fuera (desde el 16/12/2026):
   - Las 21 tipografías están en `fuentes/` y se declaran en `css/fuentes.css`. Son los mismos archivos que servía Google Fonts (comprobados byte a byte; Oswald, dibujado igual píxel a píxel). Salen de los paquetes `@fontsource` de npm.
   - JSZip 3.10.1 está en `js/lib/jszip.min.js` (idéntico al de cdnjs). Se carga solo al exportar varias fotos a la vez.
   - Usa el kit común del Lab (`/kit/kit.css` y `/kit/kit.js`) para la cabecera y el modo claro/oscuro.
   - **Funciona sin conexión** con `sw.js` (caché `revela-vN`, que solo borra sus propias copias). Primero intenta la red, así que siempre se ve la última versión. Guarda al instalar la app, el kit, JSZip y las tipografías latinas; las de otros alfabetos, la primera vez que se usan. **Al añadir o renombrar un archivo, ponlo en la lista de `sw.js` y sube la versión.**
3. **Copias de la app:**
   - El repo de GitHub es la versión pública y la de referencia. Su `index.html` lleva una línea más en el `<head>`: `<meta name="description" …>`.
   - El artefacto de Claude ("Revela · editor de fotos") era una copia de un solo archivo donde se probaba primero. Desde la separación en archivos ya no es igual que el repo: si se vuelve a usar, hay que actualizarlo a partir de los archivos del repo.
4. **Forma de trabajar acordada con el usuario:** primero se actualiza el artefacto y después se pregunta antes de subir a GitHub. No se sube sin que el usuario lo confirme.
5. **Comprobaciones antes de publicar:**
   - Sintaxis de cada script con `node --check js/*.js` (uno por uno).
   - Una prueba en Chromium sin interfaz con Playwright, que no tiene que dar errores en consola.
6. **Fuera de claude.ai**, la descarga usa un enlace `<a download>`. Dentro de un artefacto de Claude usa la capacidad `downloads` (`window.claude.use('downloads')`), declarada en el artefacto.

---

## Funciones

### Importar y organizar
- Arrastrar y soltar una o varias imágenes. Al soltar se elige si van como **fotos nuevas** o como **capa** de la foto actual.
- También se pueden abrir con un botón o pegar con Ctrl+V.
- La **tira de fotos** de abajo permite trabajar con varias imágenes. Cada foto es un documento con su propio historial.
- Al empezar se carga una **foto de ejemplo** (un atardecer dibujado por código), que se sustituye al abrir fotos reales.

### Formato y encuadre
- Proporciones: Original, 1:1, 4:5, 9:16, 16:9, 3:2, 2:3, 4:3, 3:4, A4, 21:9 y Libre (ancho y alto a elegir).
- Para encuadrar se arrastra la foto en el lienzo. Se acerca con la rueda del ratón o pellizcando, y se puede rotar, girar ±90°, voltear y elegir entre rellenar o encajar entera.

### Ajustes (estilo Lightroom y Resolve)
- **Luz:** exposición, contraste, altas luces, sombras, desvanecer y compresión de luces (las luces altas se suavizan como en la película).
- **Color:** temperatura, matiz, intensidad, saturación y densidad de color.
- **Ruedas de color** de sombras, medios y luces, como el Lift, Gamma y Gain de Resolve. Cada rueda tiene un punto que se arrastra hacia un color y una barra de brillo.
- **Curva de tonos** por canal (RGB, R, G y B) sobre el histograma de la foto. La curva es de tipo monótono, así que no hace ondas raras.
- **Mezclador de color** (HSL) con 8 tonos: tono, saturación y luminancia de cada uno.
- **Duotono:** un mapa de degradado con 8 combinaciones listas.

### Estilos (unos 75 presets en 6 categorías)
- **Rápidos:** Polaroid, Instantánea, Álbum de fotos, Desechable, Vintage, Super 8, VHS, Cine nocturno, Carrete 35 mm, Medio formato, Diapositiva, Instantánea vintage, Galería, Postal, Recorte, Cinemascope, Tráiler, Lomo, Noir, Antiguo y Fanzine. Cambian a la vez el color, los efectos y el marco.
- **Cine (estilo Resolve):** Teal y naranja, Blockbuster, Copia de proyección, Negativo de cine, Thriller acero, Drama nórdico, Hora dorada, Noche azul, Noche americana, Neo-noir, Bélico, Cine 70, Ciencia ficción, Indie, Anamórfico, Monocromo cine, Western, Neón, Verde digital y Blanqueo omitido.
- **Foto (estilo Lightroom):** Oscuro y sereno, Luminoso, Teal mate, Otoño cálido, Boda suave, Urbano, Retrato limpio, Paisaje, Crema, Fresco y Desaturado.
- **Película:** Retrato 400, Pastel 400H, Vivo 100, Clásico 64, Paisaje 50, Cotidiano 200, Dorado 200, Ultra 400, Tungsteno 800 y Proceso cruzado.
- **B/N:** Grano 400, Plata 400, Filtro rojo, Infrarrojo, Selenio, Sepia, B/N mate y Alto contraste.
- **Arte:** Infrarrojo color, Polvo rosa, Desierto, Bosque, Nórdico, Mate, Pastel, Lo-fi, Años 70, Melancolía, Frío y Verano.
- Hay una barra de **intensidad** de 0 a 150 %.
- Los nombres son genéricos a propósito: no se usan marcas de película ni títulos de películas reales.

### Efectos
- Grano (con tamaño), halación, resplandor, fuga de luz, viñeta (positiva o negativa), desenfoque de bordes, aberración cromática, líneas de vídeo y fecha de cámara (texto editable).
- **Bandas de cine:** 1,85:1, 2:1, 2,39:1 y 2,76:1.
- **19 texturas generadas por código:** papel viejo, acuarela, kraft, lienzo, cuadrícula, hormigón, polvo, película rayada, película quemada, prisma, bokeh, gotas, luz de persiana, manchas químicas, pliegues, arrugado, fotocopia, semitono (puntos de trama calculados desde la imagen) y grunge.

### Marcos (18)
- Sin marco, borde fino, borde negro, esquinas redondas, Polaroid, instantánea, cinta adhesiva, copia flotante, paspartú, cuadro de galería, carrete 35 mm, negativo 6×6, Super 8, diapositiva, emulsión instantánea, sello postal, borde dentado y papel rasgado.
- Se puede elegir el color del marco y el **color del fondo**, que usan los marcos que imitan un objeto apoyado sobre una superficie.
- Texto escrito a mano al pie en Polaroid, instantánea, paspartú, cinta, borde dentado, diapositiva y sello.

### Texto, formas y capas
- **Texto:** 21 tipografías, tamaño, color, alineación, mayúsculas, cursiva, solo contorno, espaciado, interlineado, rotación, sombra, contorno y etiqueta de fondo.
- **Formas:** rectángulo, círculo, degradado, recuadro, anillo, estrella, franjas y código de barras.
- **Panel de capas:** mostrar u ocultar, ordenar, duplicar, eliminar, opacidad, 12 modos de fusión y, en las fotos, si les afectan el revelado y el estilo.
- Colores sacados de la foto para usarlos en textos y formas.

### Generador de portadas
- **Tipos:** álbum de música, revista, cartel de cine, libro, evento, pódcast, viaje, moda y redes sociales, o "Sorpréndeme".
- **Campos opcionales:** título, subtítulo y detalle. Si se dejan vacíos, se usan textos de ejemplo inventados.
- **Cómo funciona:** genera 6 diseños por tanda. Cada diseño combina:
  - Una de **14 composiciones**: titular inferior, clásico centrado, rejilla suiza, banda de color, marco interior, vertical, disco, eco, partido, revista con código de barras, mínimo, cartel duotono, insignia retro y número gigante.
  - Una de **16 parejas tipográficas**.
  - Uno de **6 esquemas de color** sacados de la foto: color de la foto, duotono, B/N con acento, papel, complementario y nocturno.
- Los títulos se miden y se ajustan para que quepan.
- "Variaciones del último aplicado" mantiene la composición y cambia tipografías y colores.
- Hay además **9 plantillas fijas** (clásicas).

### Exportar
- Formatos JPG, PNG y WebP, con calidad ajustable.
- Tamaño: máximo (hasta 4096 px usando la imagen original a resolución completa), 2048, 1600 o 1080 px.
- Exporta la foto actual o **todas en un .zip**.
- **Edición en lote:** copia ajustes, curvas, ruedas, estilo, efectos y marco (y si se marca, también el formato) a todas las fotos abiertas.

### Otros
- Deshacer y rehacer (Ctrl+Z, Ctrl+Mayús+Z y Ctrl+Y), con 60 pasos por foto.
- Botón **Antes**: mantenlo pulsado para ver el original.
- Flechas para mover la capa seleccionada (más rápido con Mayús) y Supr para borrar textos o formas.
- Diseño adaptable: en escritorio hay herramientas, panel, lienzo y capas; en móvil el lienzo va arriba y el panel debajo.
- Funciona en tema claro y oscuro.
- **Icono y logo:** una Polaroid con un sol poniéndose sobre fondo grafito, en SVG dentro del propio HTML (favicon en una URI de datos).

---

## Arquitectura técnica (resumen para tocar el código)

### Estado
- `IMGS[id]`: cada imagen cargada guarda la original (`full`), una copia de previsualización de 1600 px (`prev`), una pequeña de 480 px (`small`) para miniaturas y la miniatura de la tira (`thumb`).
- `DOCS[]`: los documentos (uno por foto). Campos clave:
  `ratio, cw, ch, bg, adj, wh, curve, hsl, duo, look, lookAmt, fx, frame, layers[], sel, hist[], fut[]`.
- **Capas:**
  - `image`: `img, cx, cy, scale, rot, flip, fit, fx`.
  - `text`: `text, font, weight, size` (en milésimas del ancho), `x, y, align, …`.
  - `shape`: `kind, x, y, w, h, color, …`.
  - Todas tienen además `opacity, blend, vis`.
  - Las posiciones van normalizadas entre 0 y 1, así que cambiar la proporción o exportar a otro tamaño no las rompe.
- El documento de previsualización mide **1400 px de lado largo** (`PREV`). Al exportar se renderiza con `render(d,{scale,full:true})`.

### Proceso de render (`render(d, o)`)
1. Fondo, y luego cada capa en orden con su modo de fusión. A las capas de foto se les aplica `develop()`, con caché por clave de parámetros.
2. `overlays()` sobre toda la composición: aberración, desenfoque de bordes, resplandor y halación, textura, fuga de luz, líneas, viñeta, grano, bandas y fecha.
3. `framed()` añade el marco y devuelve un lienzo más grande. `frameGeo()` calcula los márgenes, que también se usan para saber dónde cae el ratón sobre el lienzo.

### Motor de color (`develop(src, P)`)
- `lookParams(d)` combina el estilo elegido (por su intensidad) con los ajustes del usuario en un objeto `P`. Devuelve `null` si todo es neutro.
- Se construye una tabla de 256 valores (LUT) por canal con:
  1. Exposición, sombras y luces, contraste y desvanecer.
  2. Temperatura y matiz.
  3. Lift y gain de color (`lift`, `gain`).
  4. Ruedas de color (gain → lift → gamma).
  5. Compresión de luces.
  6. Curva del estilo, mezclada según la intensidad.
  7. Curva del usuario.
- Por píxel se aplica: mezcla de canales (`mix`), B/N con pesos (`bw`), saturación e intensidad (vibrance), densidad, HSL de 8 tonos (tabla de 360 grados), virado de sombras y luces (`split`) y duotono.
- Los presets están en `FP` (parámetros) y `LOOKS` (nombre, categoría `c`, parámetros `p`, y en los rápidos también `fx` y `frame`). El ayudante `wv(tono, cantidad, brillo)` define las ruedas.

### Generador
- `KINDS` (textos de ejemplo y proporciones por tipo), `PAIRS` (tipografías), `SCH` (esquemas de color) y `ARCH` (composiciones).
- Cada composición es una función que recibe un contexto `c` con ayudantes: `dt` (texto grande), `st` (texto secundario con encaje automático), `fit`, `hN`, `rule` y `vrule`.
- `makeRec()` crea una "receta" con semilla. `genDesign(d, rec)` es determinista para una misma receta.

### Interfaz
- Los controles se enlazan con `data-b="ruta"`:
  - `adj.exp`, `fx.grain`…: el documento.
  - `L.size`: la capa seleccionada.
  - `I.scale`: la foto seleccionada.
  - `E.fmt`: los ajustes de exportación.
  - `wh.s.2`: el brillo de la rueda de sombras.
- Las acciones van por `data-act` y la función `act()`.
- `syncAll()` refresca la interfaz y `req()` pide un nuevo render en el siguiente fotograma.

---

## Cómo probar en local

```bash
# abrir directamente
xdg-open index.html            # o doble clic

# comprobar la sintaxis de cada script
for f in js/*.js; do node --check "$f"; done
```

Abierta con doble clic no hay kit (no aparece la cabecera del Lab) ni modo sin conexión; todo lo demás funciona igual.

---

## Historial

| Commit | Cambio |
|---|---|
| `9f01847` | Primera subida manual del editor (capas, formatos, ajustes, estilos, texturas, marcos, generador, exportación) |
| `4512785` | Etalonaje de cine, presets tipo Lightroom, ruedas de color, compresión de luces, densidad y bandas de cine |
| `6169df4` | Nuevo icono y logo: Polaroid con sol |
| — | El repositorio pasa a la organización youniverseslab (youniverseslab.github.io/revela) |

## Ideas pendientes (no hechas)
- Mostrarla en el catálogo del Lab (youniverseslab.github.io/catalogo): ya tiene su ficha, falta marcarla como visible en `/admin`.
- Un `apple-touch-icon` en PNG para cuando se guarda la web en la pantalla de inicio de un iPhone.
- Comprobar en la web publicada cómo quedan los diseños con las tipografías reales y que la exportación funciona.

## Licencia

El código de Revela es software libre: puedes usarlo, estudiarlo, modificarlo y compartirlo bajo los términos de la [GNU General Public License, versión 3 o posterior](LICENSE). Si distribuyes una versión modificada, también debe ser software libre bajo la misma licencia y con su código disponible.

Copyright © 2026 YOUNIVERSES. El nombre, el logotipo y la marca YOUNIVERSES no forman parte de la licencia: no se pueden usar sin permiso (por ejemplo, para presentar como oficial una versión modificada).

Lo de terceros conserva su propia licencia:

- `js/lib/`: JSZip, con su licencia (dentro del propio archivo).
- Tipografías de `fuentes/`: Abril Fatface, Anton, Archivo Black, Bebas Neue, Caveat, Cormorant Garamond, DM Serif Display, Figtree, Fraunces, Instrument Serif, Inter, Oswald, Playfair Display, Rubik Mono One, Shrikhand, Space Mono, Syne, Unbounded, VT323 (SIL Open Font License 1.1); Permanent Marker y Special Elite (Apache 2.0). El texto de cada licencia, con su autor, está en `fuentes/licencias/`.
