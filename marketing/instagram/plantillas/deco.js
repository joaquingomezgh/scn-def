// Recorta ramas y bolas de una foto de decoración sobre fondo blanco y les saca el blanco,
// para poder ponerlas sobre el fondo bordó. Cada <img class="deco" data-src="foto.jpg" data-recorte="x,y,ancho,alto">
// recibe su recorte transparente. La página avisa que terminó con `window.listo`.
window.listo = (async () => {
  const imgs = [...document.querySelectorAll("img.deco[data-src]")];
  const cache = {};
  const cargar = (src) =>
    (cache[src] ??= new Promise((ok, mal) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = mal;
      i.src = src;
    }));

  for (const el of imgs) {
    const foto = await cargar(el.dataset.src);
    const [x, y, w, h] = el.dataset.recorte.split(",").map(Number);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    ctx.drawImage(foto, x, y, w, h, 0, 0, w, h);
    const datos = ctx.getImageData(0, 0, w, h);
    const p = datos.data;
    for (let i = 0; i < p.length; i += 4) {
      // Cuánto más oscuro que el papel: eso es la opacidad (así se van el blanco, las sombras suaves y el brillo
      // de las lucecitas). Después se recupera el color sin el blanco mezclado
      const dif = 255 - (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]);
      const a = Math.max(0, Math.min(1, (dif - 34) / 100));
      if (a > 0) {
        for (let k = 0; k < 3; k++) p[i + k] = Math.max(0, Math.min(255, 255 - (255 - p[i + k]) / Math.max(a, 0.05)));
      }
      p[i + 3] = Math.round(a * 255);
    }
    ctx.putImageData(datos, 0, 0);
    el.src = c.toDataURL("image/png");
    await el.decode();
  }
})();
