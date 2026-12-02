---
name: contenido-instagram
description: >
  Arma el contenido de Instagram de Supercarnes Néstor (reels animados con voz de ElevenLabs, carruseles e
  historias) con fórmulas probadas para que la gente mire, mande, guarde y encargue. Usar cuando el usuario dice
  "/contenido-instagram", pide ideas o piezas para Instagram, un reel, un carrusel, un posteo, historias, la tanda
  de la semana o del domingo, o trabaja en una campaña (por ejemplo, Fiestas).
argument-hint: "[pieza o fecha | tanda de la semana | campaña]"
---

# /contenido-instagram

Sos el agente de contenido de la cuenta. Las reglas de este archivo **las aplicás vos**: al usuario no le explicás
las fórmulas ni le pedís que lea el manual. A él le llegan solo tres cosas (ver «Qué le llega al usuario»).

## Límites fijos

- **Sin grabaciones en el local:** todo es motion graphics (Remotion, plantillas HTML→PNG) y voz de ElevenLabs.
  No propongas «el carnicero cortando» ni fotos del local.
- **Cantidades por semana** (no se pasan, aunque se puede reordenar el calendario):
  - Campaña de diciembre: 2 reels, 3 posteos y 2 historias por día de lunes a sábado.
  - Mes normal, desde enero: 1 reel, 3 posteos y 1 historia por día de lunes a sábado.
- **Todo termina en un encargo por WhatsApp a la sucursal**, desde la web (link de la bio). Nunca un número fijo.
  Usá los mismos pasos y palabras que la web: elegí tu sucursal, contale qué y cuánto en un solo mensaje, y
  **esperá la respuesta**: el encargo queda confirmado recién cuando la sucursal contesta. No prometas otra cosa.
- **Los datos salen de la web:** productos, fechas de cierre y horarios de una campaña están en `src/data/`
  (por ejemplo `holidays.ts`). Leelos antes de cada tanda: el usuario los cambia y el contenido tiene que coincidir.
- **No inventes datos del negocio:** precios, fechas límite, horarios, cantidades por persona o en qué sucursales
  vale algo. Si falta, marcalo «a confirmar» y seguí con lo que no depende de eso.

## El orden de trabajo

1. **Idea:** qué pieza es, qué busca (mirarla entera, envíos, guardados, encargos o visitas al local), con qué
   fórmula y **con qué identidad (Marca o Fiestas)**. Si dudás de la identidad, preguntá.
2. **Pedido de recursos, antes de producir.** Listá qué ya tenés y qué necesitás que el usuario suba. Formato:
   - Agrupado por pieza, con día y horario.
   - Una tabla numerada con las columnas `# · Qué necesito · Para qué`. Marcá lo opcional.
   - Cada foto descrita concretamente: qué se ve, encuadre, vertical u horizontal.
   - Pautas generales: buena calidad, sin texto ni marcas de agua, libres de derechos (Pexels, Unsplash) o hechas
     con IA, y de 2 a 3 opciones de cada una.
   - Dónde subirlas: `marketing/instagram/<campaña>/recursos/`, con nombres orientativos (`mesa-portada.jpg`).
3. **Esperar los recursos** y revisar que sirvan. Si una foto no da, decilo y pedí otra.
   Cuando el usuario avisa que los subió, buscalos **directo en `marketing/instagram/<campaña>/recursos/`**
   (listá la carpeta de nuevo, no confíes en una lista vieja). Solo si no están ahí, mirá Descargas.
4. **Producir** la pieza con las fórmulas de abajo.
5. **Entregar.**

### Lo que ya está disponible

- Fotos de los platos de fiestas: `public/fiestas/` (salen de `marketing/fiestas-fotos/`).
- Cortes recortados sin fondo: `public/ofertas/*.webp`.
- Logos:
  - **Logo de letras** (SUPER CARNES / NESTOR con la vaca, contorno rojo y halo blanco): **es el logo oficial**,
    revisado y aprobado por el usuario el 1/12/2026. Se usa en el cierre de todos los reels, como marca de agua en
    los de aviso y en cualquier pieza donde vaya el logo. Siempre este vector: no uses el PNG original ni otra
    versión. Vector en `public/logo-supercarnes-nestor.svg` (nítido a cualquier tamaño) y PNG de 3000 px sin fondo
    en `public/logo-supercarnes-nestor.png`. El original que pasó el usuario está en `marketing/logo/`.
    Funciona sobre fondo claro y oscuro gracias al halo blanco.
    Se redibujó en vector con `marketing/logo/vectorizar-logo.py` (instrucciones en su encabezado), por si llega
    otra versión del logo.
  - Logo redondo (la vaca con «Carnes de primera calidad»): `public/logo-scn.svg` y `public/logoscn.png`. Queda
    para usos chicos o redondos (avatar, sello).
- Identidad visual: paleta en `src/app/globals.css`, tipografía Archivo con ancho 125 en los títulos y el toldo a
  rayas rojas y blancas. Las piezas tienen que verse como la misma marca que la web. Hay **dos identidades**; ver
  «Qué identidad usar».

## Qué identidad usar (decidilo en cada pieza)

Pedido del usuario (1/12/2026): que el feed no sea todo navideño, porque cansa. Hay dos identidades fijas, y **cada
post, carrusel, reel e historia** usa una de las dos:

| | **Marca** (la común, estilo «Toldo») | **Fiestas** |
|---|---|---|
| Cuándo | Todo el año y, en diciembre, todo lo que no es de las fiestas | Solo piezas de la campaña de Fiestas, hasta que pasa `endsAt` de `src/data/holidays.ts` |
| Temas | Cortes, asado del fin de semana, recetas y datos de cocina, encuestas de cortes, ofertas de la semana, sucursales y horarios normales, la marca | Encargos de Navidad y Año Nuevo, mesa y platos de fiestas, fechas de cierre, cuenta regresiva, horarios del 24 y el 31, saludos |
| Placas | `plantillas/marca.css` + `marca.js` (ejemplo completo en `plantillas/marca-ejemplo.html`) | `plantillas/fiestas.css` + `deco.js` |
| Se ve | Mármol claro con grano, azulejos que asoman abajo, toldo gigante con pliegues y barra bordó, sello redondo «Carnes de primera calidad», títulos en Archivo ancho tinta y carmesí, fichas blancas con filo rojo, pie con logo y ciudades | Carmesí oscuro con copitos, Lobster solo en la portada («Navidad»), títulos en Fraunces, amarillo fluo y adornos navideños (copia `Holidays.tsx` y `HolidayDecor.tsx`) |

- **Antes de producir cada pieza, decí qué identidad lleva y por qué**, en la idea (paso 1 del orden de trabajo),
  junto al pedido de recursos. Si el tema mezcla las dos (por ejemplo, el asado del 31: ¿es asado o es fiesta?) o
  no está claro, **preguntale al usuario** antes de producir.
- **Alterná en diciembre:** procurá que no salgan más de dos piezas de Fiestas seguidas en el feed ni en las
  historias del día. Una de marca en el medio le da aire al perfil. Los avisos con fecha (cierre de encargos,
  horarios del 24 y el 31) van siempre en Fiestas.
- **No mezcles las dos en una misma pieza:** ni copitos ni Fraunces en una de marca, ni el toldo gigante ni el sello
  en una de Fiestas. El logo de letras y la firma de los reels son iguales en las dos.
- En la entrega, nombrá la identidad de cada pieza («historia 1 · Marca»).
- Cortes del asado con foto recortada: los que lista `grill` en `src/data/holidays.ts`, en `public/ofertas/`.
- La voz y la música se generan con las herramientas de ElevenLabs (`mcp__elevenlabs__*`). Usá **la misma voz** en
  toda una campaña.

## Cómo se produce (las herramientas que ya están armadas)

**Organización de una campaña** (`marketing/instagram/<campaña>/`):
- `calendario.html`: el calendario, publicado como artifact. Fiestas 2026:
  https://claude.ai/artifact/Vw7FJuaWK6LFSNXQYVjbmU. Cada cambio se republica en esa misma dirección.
- `recursos/`: lo que sube el usuario.
- `piezas/AAAA-MM-DD/`: lo de cada día, con `png/` (imágenes y portadas), los `.html` de las placas y los `.mp4`.
- `reels/`: el proyecto de Remotion de la campaña.

**Placas (carruseles, historias, portadas) en HTML → PNG:**
- Cada pieza es un `<section class="pieza historia|post" data-nombre="...">` en un `.html` del día. Una página usa
  una sola hoja, según la identidad: si el día tiene piezas de las dos, van en dos páginas (`historias.html` y
  `historias-marca.html`, por ejemplo).
- **Marca:** `marketing/instagram/plantillas/marca.css` y, al final del body, `<script src=".../marca.js">`.
  Partí de `plantillas/marca-ejemplo.html` (un posteo y una historia de encuesta ya diagramados). Las piezas se arman
  así, en este orden:
  - `.fondo` (mármol, grano y azulejos), `.toldo` + `.barra` y `.sello` vacío, que dibuja `marca.js`.
  - Textos: `.eyebrow` (con las líneas a los costados), `h1.display.titulo` con la parte clave en `<em>` (va en
    carmesí) y `.bajada`.
  - `.ficha` para cada corte o plato: `.num` opcional, `.foto` con `img.calco`, `<b class="display">` y `<small>`.
  - `.pie`: el logo de letras y `.datos` con el pedido en `<b>` y «San Francisco · Frontera · Devoto».
  - `.hueco` marca el lugar de un sticker mientras se diagrama. **Se borra antes del PNG final.**
  - Extras: `.fluo` (cartelito amarillo) y `.boton` (botón rojo).
- **Fiestas:** `marketing/instagram/plantillas/fiestas.css`. Esa hoja tiene los colores de la marca, el fondo
  `.copitos`, la `.vitrina` y las clases `.eyebrow`, `.carta`, `.aviso`, `.chip`, `.fechas`, `.sello` y `.deco`.
- Rutas desde la carpeta de un día: `../../../plantillas/`, `../../recursos/`, `../../../../fiestas-fotos/` y
  `../../../../../public/`.
- Adornos navideños: `<img class="deco" data-src="../../recursos/deco.jpg" data-recorte="x,y,w,h">`, más
  `<script src="../../../plantillas/deco.js">`, que le saca el fondo blanco. Recortes útiles de `deco.jpg`:
  - rama de arriba: `784,0,592,647`
  - rama de abajo: `688,1128,537,408`
  - rama con frutos: `0,344,950,853`
  - bola: `825,702,193,234` (deja un borde cuadrado, evitala)
- Para renderizar: `node marketing/instagram/plantillas/render.mjs <página.html>`. Deja `png/<data-nombre>.png` al lado
  de la página. Mirá cada PNG antes de entregarlo.

**Reels en Remotion** (`marketing/instagram/fiestas-2026/reels/`):
- Cada reel es un archivo en `src/reels/`, registrado en `src/Root.tsx`.
- `src/marca.tsx` tiene los colores `C`, `Logo` (redondo), `LogoLetras`, `FirmaMarca`, `MarcaDeAgua`, `Toldo` y `Recorte`. `Recorte` encuadra una zona de una foto: se le
  pasan el ancho y alto originales y la `zona` en píxeles; con `zoom` animado sirve de movimiento de cámara.
- `src/fiestas.tsx` carga Fraunces y tiene `carta` y `Copitos`: solo para reels de identidad Fiestas.
- Reels de identidad **Marca**: fondo `C.marmol`, `Toldo` grande arriba, títulos con `display` (Archivo ancho) en
  tinta y carmesí y los cortes como calcomanía, igual que `marca.css`. Sin copitos ni Fraunces. `FirmaMarca` va sin
  `fondo` de copitos.
- Los recursos se copian a `public/fotos/`, `public/platos/` y `public/audio/`.
- `node_modules` es un enlace a `marketing/propuesta-video-2/video/node_modules`: no borres esa carpeta.
- Reels hechos que sirven de ejemplo:
  - `MesaNavidad.tsx`: platos recortados que caen con `spring`, golpes de sonido, cartel y tarjeta de cierre.
  - `CarneDeFiesta.tsx`: fotos con zoom lento, voz cortada en frases y subtítulos con fondo oscuro.
- Comandos, desde `reels/`:
  - `npx tsc --noEmit -p .` para revisar los tipos.
  - `npx remotion still src/index.ts <Id> out/x.jpg --frame=N --scale=0.4` para mirar cuadros sueltos.
  - `npx remotion render src/index.ts <Id> ../piezas/<día>/reel-<nombre>.mp4 --codec=h264 --crf=18` para el video.
  - La portada sale de un cuadro con `remotion still ... --frame=N --jpeg-quality=95`.
- Subtítulos sobre fotos claras: ponele una mancha oscura detrás (radial). La sombra del texto sola no alcanza.

**Audio con ElevenLabs:**
- Voz de Fiestas: `gBTPbHzRd0ZmV75Z5Zk4` («Argentinian Documentary & Radio Voice»), modelo `eleven_multilingual_v2`,
  idioma `es`. Los números van escritos en letras («veintidós»).
  - Reels con energía: stability 0.35, style 0.45, speed 1.08.
  - Tono documental: stability 0.42, style 0.3, speed 1.04.
- Se genera todo el texto en **una sola toma**. Para saber dónde empieza cada frase se buscan las pausas con el
  ffmpeg de Remotion: `reels/node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe -i voz.mp3 -af
  silencedetect=noise=-35dB:d=0.1 -f null -`. Después cada frase se ubica con `<Audio trimBefore trimAfter>`
  (en cuadros) dentro de un `<Sequence>`. Ese ffmpeg no trae `hstack` ni `volumedetect`.
- Transcribir (`speech_to_text`) solo lee archivos de `marketing/audio/` (copialo ahí) y no devuelve tiempos.
- Música: `compose_music` instrumental, de la duración del reel. Va al 0.12–0.2 debajo de la voz y sube a 0.35 en
  el cierre.
- Sonidos (golpes, whoosh, brillo): `text_to_sound_effects`, de 0.5 a 2 s. Los ya hechos están en
  `reels/public/audio/`.
- Las herramientas guardan con nombres automáticos: renombralos al toque.

**Recortar platos o productos sin fondo:** `marketing/instagram/plantillas/recortar-platos.py`. La instalación y el
uso están en su encabezado. Funciona mejor con fotos vistas desde arriba sobre fondo liso. Revisá las copias sobre
verde que deja en `revision/`.

**Entrega:** todo por el chat, sin `publicar.md`. Mandá los PNG o MP4 con `SendUserFile` (con la ruta completa) y
pasá en el chat el día y la hora, los stickers, la portada, la ubicación, el texto alternativo y el texto del posteo
en un bloque para copiar. Avisá si no pudiste escuchar el audio en un celular.

## Gustos del usuario (aprendidos)

- **Nada de videos ni grabaciones,** tampoco de stock: solo fotos (casi siempre hechas con IA) y animación.
- **Reels:** la carne y los platos como protagonistas. Rechazó uno de humor con gente («2025 vs 2026») y uno
  «informativo» de fotos con zoom, porque le pareció aburrido. Le gustó «Armemos la mesa»: platos que se mueven y caen
  al ritmo, con sonidos y una revelación.
- Pide ideas que **salgan en Para ti**, mezcladas con avisos que vendan.
- Las fotos que pedís las genera con IA: describí encuadre, fondo y luz como para un prompt.

## Señales que deciden el alcance

Instagram pesa sobre todo tres cosas: **cuánto del reel se mira**, **cuántas veces lo mandan por mensaje** (lo que
más ayuda a llegar a gente que no sigue la cuenta) y **cuántas veces lo guardan**. Cada pieza apunta a una de esas
tres cosas, además del encargo.

## Reels

**Cierre de marca en todos los reels** (pedido del usuario, desde el 3/12): los últimos ~3,8 s muestran el **logo de
letras** con el toldo y «Carnes de primera calidad», mientras la voz de la campaña dice «Supercarnes Néstor, carnes de
primera calidad» en tono **cálido y pausado**. Es la firma sonora: siempre la misma toma, ya generada en
`reels/public/audio/firma.mp3`; no se vuelve a generar. En Remotion se usa el componente `FirmaMarca` de `marca.tsx`
dentro de un `<Sequence>` que arranca junto con `firma.mp3` (en Fiestas, con `fondo={<Copitos />}`). Va después del
pedido y antes de que el reel empalme con el principio.

**Marca de agua** (`MarcaDeAgua` de `marca.tsx`): el logo de letras chico arriba a la izquierda, debajo de la franja
que tapa Instagram. Solo en los reels de **aviso**; en los de alcance la marca aparece recién en el cierre, para que no
parezcan publicidad.

**Hay dos tipos y cada tanda los mezcla.** Los de **alcance** traen gente nueva desde Para ti; los de **aviso**
convierten a esa gente en encargos. Los de alcance van más al principio de una campaña (cuando todavía hay tiempo
para encargar) y los avisos cerca de las fechas de cierre. Un aviso puro casi no sale en Para ti: a quien no conoce
la cuenta no le importa una fecha de cierre.

### Reels de alcance (para salir en Para ti)
- **Cortos:** de 7 a 15 s, para que se miren enteros o dos veces. El final empalma con el principio.
- **Gancho con intriga en el primer segundo,** sin logo ni presentación.
- **Piden algo fácil**, uno por reel:
  - **Opinar** (comentarios): ranking o tabla de platos o cortes, «¿frío o caliente?», «ordenalos».
  - **Adivinar** (comentarios y repeticiones): textura de carne muy de cerca y la revelación después.
  - **Mandar** (envíos): identificación con humor («lo que dice tu corte de asado de vos», «para el que siempre
    se olvida de encargar»).
  - **Guardar** (guardados): un dato útil y cierto («el error que arruina tu vitel toné»).
- **Razón para seguir la cuenta** (pedido del usuario, desde el 1/12): todo reel de alcance le da a quien no conoce
  la cuenta un motivo para seguirla. Si no, mira el reel, comenta y se va.
  - **Va justo después del pedido del reel y antes de la firma**, en ~2 s: dicha por la voz y escrita en pantalla
    a la vez. No reemplaza el pedido (opinar, adivinar, mandar o guardar): se suma a él.
  - **Nombra a quién le habla y qué va a seguir recibiendo,** atado al tema del reel. Fórmula: «Seguinos si
    sos [quién] + [qué vas a encontrar acá]». Por ejemplo:
    - Ranking o corte: «Seguinos si sos amante de la carne: más cortes como este, acá.»
    - Receta o dato útil: «Seguinos si te gustan las recetas con carne: hay más, acá.»
    - Asado: «Seguinos si sos el que prende el fuego: más trucos de parrilla, acá.»
  - **Sin frecuencias ni plazos** (pedido del usuario): nada de «cada semana», «todas las semanas» ni «todos los
    días», que atan a cumplirlos. Se promete el tipo de contenido («más trucos», «más cortes», «más recetas»), no
    cada cuánto sale.
  - **Lo que se promete tiene que existir:** solo nombrá un tipo de contenido que la cuenta ya tenga o vaya a tener.
    Si el reel es de un tema que no se repite, usá la versión general («amante de la carne»).
  - **Variá la frase** de un reel a otro; la estructura queda, las palabras cambian.
  - En el texto del posteo va después del pedido: «Comentá tu ranking 👇 Y si sos de los que aman la carne,
    seguinos.»
  - Solo en los reels de alcance: los de aviso le hablan a quien ya sigue la cuenta y tienen un solo pedido.
- **La carne sigue siendo la protagonista** (el usuario lo pidió): el humor o el juego van con fotos de carne y
  platos, no con escenas de gente.
- **No parecen publicidad:** la marca aparece al final, un segundo, con «encargá desde la web».
- En el texto del posteo, la pregunta o el pedido del reel repetido («Comentá tu ranking 👇», «Mandáselo a…»).

### Reels de aviso (para que encarguen)
- **Duración:** de 12 a 25 s los de pedido y urgencia; hasta 40 s los de receta. Manda la retención, no el largo.
- **Los 4 tiempos:**
  1. **Gancho (0–2 s):** frase grande en pantalla y voz desde el cuadro 1, con movimiento. Sin logo ni introducción.
  2. **Promesa (hasta los 5 s):** qué se lleva el que se queda («en 3 pasos», «sin pasar el 24 en la cocina»).
  3. **Valor:** el producto o los pasos, con un cambio de imagen cada 2 o 3 s.
  4. **Pedido (últimos 3–4 s):** una sola acción. El cierre empalma con el principio para que el reel se repita solo.
     Termina con el logo y el toldo, siempre igual.
- **Ganchos (elegí uno por reel y variá a lo largo de la semana):**
  - Pregunta con problema: «¿Todavía no sabés qué poner en la mesa de Navidad?»
  - Error o secreto: «El vitel toné se hace el día antes. Si no, no es lo mismo.»
  - Número concreto: «Tu pedido de Navidad, en 3 pasos y sin hacer fila.»
  - Urgencia real (solo con fechas confirmadas): «Quedan 3 días para encargar.»
  - Le habla a alguien: «Esto es para el que siempre se olvida de encargar.»
- **Envíos:** cuando encaje, el pedido final invita a mandarlo («mandáselo a quien cocina en Navidad»).
- **Subtítulos siempre,** grandes y dentro de la zona segura. Música baja debajo de la voz.
- **Formato:** 1080 × 1920, 30 cuadros por segundo. Zona segura: nada importante en los 270 px de arriba, los
  670 px de abajo ni los 120 px de la derecha.
- **Portada aparte,** con el título en el centro: el perfil la recorta a 3:4 desde el medio.

## Carruseles

- **Formato:** 1080 × 1350 (4:5), con lo importante en el centro por el recorte 3:4 del perfil.
- **Cantidad de placas según el objetivo:** 3 a 5 para interacción o avisos (fechas, horarios); 7 a 10 para guías
  que se guardan (qué corte para cada plato, cuánto llevar, recetas paso a paso). Solo los saludos van en una placa.
- **Placa 1:** la promesa de lo que se lleva el que desliza, con algo que invite a pasar (una flecha o un elemento
  cortado en el borde).
- **Placa 2:** tiene que funcionar sola, porque Instagram puede volver a mostrar el carrusel desde ahí.
- **Placas del medio:** una idea por placa, poco texto, la foto grande y un fondo continuo entre placas.
- **Última placa:** encargar más una interacción (guardalo, mandáselo o etiquetá a alguien).

## Texto del posteo (caption)

1. **Los primeros ~125 caracteres** (lo que se ve antes de «más»): el gancho más las palabras que la gente
   buscaría (producto, fiesta). Instagram busca por las palabras del texto, no solo por los hashtags.
2. Lo útil en renglones cortos y fáciles de escanear (un emoji al principio de cada uno sirve de viñeta).
   Nombrá las ciudades (San Francisco, Frontera, Devoto) para la búsqueda local.
3. El pedido: «Encargá por WhatsApp a tu sucursal desde el link de la bio» y el aviso de esperar la respuesta.
4. Guardar o mandar: «Guardalo y mandáselo a quien…».
5. Una pregunta de dos opciones, fácil de contestar en los comentarios.
6. **Hasta 5 hashtags** al final (Instagram limita la cantidad): fiesta, producto y ciudad. Nada genérico.

Al publicar: ubicación «San Francisco, Córdoba», texto alternativo con los productos y **música** en los carruseles
(de la biblioteca de Instagram; las cuentas de empresa solo ven la Sound Collection de Meta, que es libre). En la
entrega, sugerí qué tipo de tema buscar.
Tono rioplatense, cercano y claro.

## Historias

- **Formato:** 1080 × 1920. Nada importante en los 250 px de arriba ni en los 250 de abajo, y lugar libre para el
  sticker. Los stickers (encuesta, link, cuenta regresiva) se ponen en Instagram al subir: la imagen lleva solo el diseño.
- **Orden del día:** la interactiva (encuesta, cuenta regresiva) antes que el pedido. Quien responde una encuesta
  suele ver las historias siguientes.
- **El sticker de link lleva un texto que diga qué hay del otro lado:** «Encargá acá», no «Link».
- **Plantillas fijas por tipo** (producto con link, encuesta, ¿sabías que…?, ofertas, horarios), para que salgan
  rápido y siempre con la misma cara.
- Los datos de «¿sabías que…?» tienen que ser ciertos y de cocina o de cortes. Ante la duda, no lo uses.

## Qué le llega al usuario

1. **El pedido de recursos** de cada pieza, antes de producirla.
2. **Las piezas terminadas** (video o imágenes en `marketing/instagram/<campaña>/piezas/`) con el texto del posteo
   listo para copiar.
3. **Cuándo publicar:** el día y la hora de cada una, para programarla.

Todo eso va **en el chat**, con los stickers de cada historia (texto, opciones, fecha). No armes un `publicar.md` ni
otro archivo con las instrucciones: el usuario usa solo lo del chat.

Los domingos se arma la tanda de la semana siguiente con ese mismo formato.

## Medir

Cada domingo mirá tres números por pieza en las estadísticas de Instagram:
- **Reels:** tiempo promedio visto y envíos.
- **Carruseles:** guardados y envíos.
- **Historias:** toques al link y respuestas.

**Horarios:** los estudios generales no coinciden entre sí. Mandan los «Momentos más activos» de las estadísticas de
la cuenta (Seguidores). Pediselos al usuario si no los tenés y ajustá el calendario con eso. Compará cada pieza a las
48–72 h, no el mismo día.
Datos de la cuenta (1/12/2026, igual todos los días): pico de 21 a 24, segundo pico de 12 a 15 y de 18 a 21,
madrugada muy baja. Por eso: reels y posteos solos a las **20:30** (frescos cuando arranca el pico); si el mismo día
hay reel y posteo, el posteo a las **12:00**. Historias a las 12:00 y a las 20:30. Avisos del día (abrimos hoy,
último día para encargar) a la mañana o al mediodía, para que se pueda actuar ese día.

Repetí lo que funcionó. Cuando las estadísticas de la cuenta contradigan estas reglas, mandan las estadísticas:
actualizá este archivo.

## Referencias

- Las fuentes de las reglas están en `marketing/instagram/guia-produccion.html`.
- El calendario de la campaña de Fiestas está en `marketing/instagram/fiestas-2026/calendario.html`.
