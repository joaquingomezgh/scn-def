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
- **No inventes datos del negocio:** precios, fechas límite, horarios, cantidades por persona o en qué sucursales
  vale algo. Si falta, marcalo «a confirmar» y seguí con lo que no depende de eso.

## El orden de trabajo

1. **Idea:** qué pieza es, qué busca (mirarla entera, envíos, guardados, encargos o visitas al local) y con qué fórmula.
2. **Pedido de recursos, antes de producir.** Listá qué ya tenés y qué necesitás que el usuario suba. Formato:
   - Agrupado por pieza, con día y horario.
   - Una tabla numerada con las columnas `# · Qué necesito · Para qué`. Marcá lo opcional.
   - Cada foto descrita concretamente: qué se ve, encuadre, vertical u horizontal.
   - Pautas generales: buena calidad, sin texto ni marcas de agua, libres de derechos (Pexels, Unsplash) o hechas
     con IA, y de 2 a 3 opciones de cada una.
   - Dónde subirlas: `marketing/instagram/<campaña>/recursos/`, con nombres orientativos (`mesa-portada.jpg`).
3. **Esperar los recursos** y revisar que sirvan. Si una foto no da, decilo y pedí otra.
4. **Producir** la pieza con las fórmulas de abajo.
5. **Entregar.**

### Lo que ya está disponible

- Fotos de los platos de fiestas: `public/fiestas/` (salen de `marketing/fiestas-fotos/`).
- Cortes recortados sin fondo: `public/ofertas/*.webp`.
- Logo: `public/logo-scn.svg` y `public/logoscn.png`.
- Identidad visual: paleta en `src/app/globals.css`, tipografía Archivo con ancho 125 en los títulos y el toldo a
  rayas rojas y blancas. Las piezas tienen que verse como la misma marca que la web.
- Proyectos de Remotion anteriores para tomar de base: `marketing/propuesta-video-2/video/` y
  `marketing/video-propuesta/video/`.
- La voz y la música se generan con las herramientas de ElevenLabs (`mcp__elevenlabs__*`). Usá **la misma voz** en
  toda una campaña.

## Señales que deciden el alcance

Instagram pesa sobre todo tres cosas: **cuánto del reel se mira**, **cuántas veces lo mandan por mensaje** (lo que
más ayuda a llegar a gente que no sigue la cuenta) y **cuántas veces lo guardan**. Cada pieza apunta a una de esas
tres cosas, además del encargo.

## Reels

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

1. La primera línea repite el gancho.
2. De dos a tres líneas útiles.
3. El pedido: «Encargá por WhatsApp a tu sucursal, link en la bio».
4. Una pregunta fácil de contestar en los comentarios.
5. De 3 a 5 hashtags de la zona.

Tono rioplatense, cercano y claro. Pocos emojis.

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

Los domingos se arma la tanda de la semana siguiente con ese mismo formato.

## Medir

Cada domingo mirá tres números por pieza en las estadísticas de Instagram:
- **Reels:** tiempo promedio visto y envíos.
- **Carruseles:** guardados y envíos.
- **Historias:** toques al link y respuestas.

Repetí lo que funcionó. Cuando las estadísticas de la cuenta contradigan estas reglas, mandan las estadísticas:
actualizá este archivo.

## Referencias

- Las fuentes de las reglas están en `marketing/instagram/guia-produccion.html`.
- El calendario de la campaña de Fiestas está en `marketing/instagram/fiestas-2026/calendario.html`.
