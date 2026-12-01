# Video de propuesta 2: Instagram de Supercarnes Néstor (versión 2)

Video vertical de 1080 por 1920, sin subtítulos y de 1:40 aproximadamente. Se manda por WhatsApp.
Habla en general (no le habla a Néstor), y va sin prueba gratis, sin publicidad paga y sin precio.

## Cómo se arma
- **Voz:** ElevenLabs, voz Carlos Pro (Argentinian Documentary & Radio). Se graba **en una sola toma** para que suene siempre la misma persona.
  - Modelo `eleven_multilingual_v2`: estabilidad 0.45, similitud 0.8, estilo 0.35, velocidad 1.05.
  - Entre bloque y bloque van pausas de un segundo (`<break time="1.0s" />`).
- **Música:** ambiente y natural, con un tramo más festivo en la parte de las fiestas.
- **Video:** HTML con animaciones GSAP, capturado cuadro por cuadro con Playwright y unido con ffmpeg. No usa Remotion.
- **Estética:** la de la web, con los azulejos blancos, el toldo a rayas, los paneles blancos, las cartulinas con cinta y los cortes con borde blanco.
  - Las fotos se muestran enmarcadas y a su tamaño real, nunca estiradas a pantalla completa.

## Archivos (`video-html/`)
- `index.html`, `estilos.css` y `linea.js`: las escenas y la línea de tiempo. Los segundos coinciden con la voz final.
- `voz.mjs`: arma `out/voz.wav` a partir de la toma única de `voz-v2/`.
  - Acelera la voz un 8 % sin cambiarle el tono, deja pausas parejas y escribe `tiempos.json`.
- `render.mjs`: exporta el MP4 y mezcla la voz con la música (ambiente al 16 %; en las fiestas suena el tramo festivo).
  - `node render.mjs --cuadros 5,20` saca capturas sueltas para revisar.
- La música está en `musica/fondo-ambiente.mp3` y `musica/fondo-fiestas.mp3`.
- La carpeta `video/` es la primera versión, hecha con Remotion. Se puede borrar si esta queda.

## Texto de la voz

**1. Diciembre**
Diciembre es el mes en que más carne se vende en todo el año. Vitel toné, matambre, lechón, el asado de Año Nuevo. ¿Y dónde decide hoy la gente qué comprar y a quién? Cada vez más, en Instagram.

**2. Hoy**
Hoy, el Instagram de Supercarnes Néstor muestra las ofertas de la semana. Es un buen punto de partida. Pero una lista de precios, sola, no alcanza para tentar. Hay más de cuatro mil seguidores esperando un motivo para comprar.

**3. Con contenido**
Con contenido pensado para la marca, el mismo perfil cambia por completo. La carne, de protagonista. Reels que dan hambre. Historias que invitan a encargar. Tres publicaciones por semana, además de las ofertas.

**4. De Instagram al pedido**
¿Y cómo se convierte eso en compras? Una clienta ve el reel del matambre. Toca el link, entra a la web, elige la sucursal que le queda más cerca… y manda su pedido por WhatsApp. Directo al local. Sin llamar, sin esperar.

**5. Las fiestas**
Y para las fiestas, una campaña especial: «Encargá tu carne de las fiestas con tiempo». Arranca el viernes cuatro de diciembre. Pedidos para Navidad, hasta el veintiuno. Para Año Nuevo, hasta el veintinueve. Todo con contenido propio: reels, historias y posteos que invitan a encargar. Y cada sucursal sabe con tiempo cuánto preparar.

**6. Después de las fiestas**
Y cuando terminan las fiestas, el trabajo sigue. Una campaña de marketing para todo el año: reels, posteos e historias cada semana, que mantienen la marca presente y suman clientes nuevos, mes a mes.

**7. Lo que se gana**
Más pedidos. Clientes nuevos. Una marca que se ve tan bien como su carne. Para salir el cuatro de diciembre, hay que empezar ya. Supercarnes Néstor: carnes de primera calidad, ahora también en Instagram.
