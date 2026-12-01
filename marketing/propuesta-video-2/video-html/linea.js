// Línea de tiempo del video. Los segundos coinciden con out/voz.wav (ver tiempos.json).
// render.mjs la recorre cuadro por cuadro con window.irA(segundos).
const DURACION = 104.5;

// Luces de la guirnalda y destellos de fondo para las fiestas
(() => {
  const focos = document.getElementById("focos");
  const colores = ["#ffd27a", "#ff8a5c", "#fff1c9", "#ffb347"];
  for (let i = 0; i < 14; i++) {
    const x = 20 + i * 76;
    // Misma curva que el cable del SVG (dos tramos cuadráticos)
    const curva = (px) => {
      const q = (a, c, b, t) => (1 - t) ** 2 * a + 2 * (1 - t) * t * c + t ** 2 * b;
      if (px <= 540) { const t = (px + 20) / 560; return q(120, 240, 130, t); }
      const t = (px - 540) / 560; return q(130, 30, 150, t);
    };
    const f = document.createElement("i");
    f.className = "foco";
    const c = colores[i % colores.length];
    f.style.cssText = `left:${x - 13}px; top:${40 + curva(x) * 0.5 + curva(x) * 0.5}px; background:${c}; box-shadow:0 0 24px 8px ${c}88, 0 0 60px 18px ${c}33;`;
    focos.appendChild(f);
  }
  const bokeh = document.getElementById("bokeh");
  for (let i = 0; i < 22; i++) {
    const b = document.createElement("i");
    const s = 60 + ((i * 37) % 140);
    b.style.cssText = `width:${s}px; height:${s}px; left:${(i * 173) % 1080 - 40}px; top:${300 + ((i * 271) % 1500)}px;`;
    bokeh.appendChild(b);
  }
})();

const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out", duration: 0.6 } });

// Ayudas
const mostrar = (sel, t) => tl.set(sel, { visibility: "visible" }, t);
const ocultar = (sel, t) => tl.set(sel, { visibility: "hidden" }, t);
const entra = (sel, t, desde = {}, d = 0.6) => tl.from(sel, { autoAlpha: 0, y: 60, ...desde, duration: d }, t);
const sale = (sel, t, hacia = {}, d = 0.35) => tl.to(sel, { autoAlpha: 0, y: -40, ease: "power2.in", ...hacia, duration: d }, t);
const salta = (sel, t, desde = {}) => tl.from(sel, { autoAlpha: 0, scale: 0.4, ease: "back.out(2)", duration: 0.5, ...desde }, t);

// El toldo se despliega al arrancar
tl.from("#toldo", { scaleY: 0, transformOrigin: "top", duration: 0.7 }, 0);

// ---------- 1. Diciembre (0.4 – 13.6) ----------
mostrar("#e1", 0);
entra("#e1-cartel", 0.35, { y: 80, scale: 0.96 }, 0.7);
sale("#e1-cartel", 4.05);
entra("#e1-f1", 4.25, { y: 260, rotate: 8 }, 0.7);
entra("#e1-f2", 4.95, { y: 260, rotate: -8 }, 0.7);
entra("#e1-f3", 5.7, { y: 260, rotate: 6 }, 0.7);
entra("#e1-f4", 6.6, { y: 260, rotate: -6 }, 0.7);
salta("#e1-l1", 4.35);
salta("#e1-l2", 5.15);
salta("#e1-l3", 6.05);
salta("#e1-l4", 6.85);
tl.fromTo("#e1-fotos", { scale: 1 }, { scale: 1.04, duration: 4.4, ease: "none" }, 4.2);
sale("#e1-fotos", 8.4, { y: 0 }, 0.3);
entra("#e1-pregunta", 8.65, { y: 80 }, 0.6);
entra("#e1-ig", 11.85, { y: 30 }, 0.5);
salta("#e1-ig .ig", 11.9, { scale: 0.3, rotate: -20 });
sale("#e1-pregunta", 13.75);
ocultar("#e1", 14.15);

// ---------- 2. Hoy (14.3 – 27.5) ----------
mostrar("#e2", 14.1);
entra("#e2 .chip:not(.verde):not(.gris)", 14.25, { y: -30 }, 0.5);
entra("#e2-cel", 14.3, { y: 500 }, 0.8);
tl.to("#e2-cel .pantalla img", { y: -360, duration: 2.4, ease: "power1.inOut" }, 15.4);
entra("#e2-o1", 16.95, { x: 300, rotate: 14 }, 0.6);
entra("#e2-o2", 17.25, { x: 300, rotate: -12 }, 0.6);
entra("#e2-o3", 17.55, { x: 300, rotate: 12 }, 0.6);
salta("#e2-ok", 18.85);
tl.to("#e2-ok", { autoAlpha: 0, duration: 0.25 }, 20.6);
tl.to(["#e2-o1", "#e2-o2", "#e2-o3"], { filter: "grayscale(0.85) brightness(0.92)", duration: 0.8, stagger: 0.1 }, 20.8);
salta("#e2-solo", 20.9);
tl.to("#e2-solo", { autoAlpha: 0, duration: 0.25 }, 24.2);
entra("#e2-seg", 24.45, { y: 120 }, 0.7);
tl.to(["#e2-o1", "#e2-o2", "#e2-o3", "#e2-cel"], { y: -110, duration: 0.7 }, 24.45);
sale("#e2", 27.55, { y: 0 }, 0.4);

// ---------- 3. Con contenido (28.2 – 40.1) ----------
mostrar("#e3", 27.9);
entra("#e3-chip", 28.2, { y: -30 }, 0.5);
entra("#e3-cel", 28.25, { y: 600 }, 0.8);
tl.from("#e3-grilla .tile", { autoAlpha: 0, scale: 0.7, duration: 0.45, stagger: 0.12, ease: "back.out(1.6)" }, 28.6);
tl.to("#e3-grilla", { scale: 1.45, duration: 1.4, ease: "power2.inOut" }, 32.45);
tl.set("#e3-reel", { autoAlpha: 0 }, 0);
tl.set("#e3-historia", { autoAlpha: 0 }, 0);
tl.to("#e3-reel", { autoAlpha: 1, duration: 0.3 }, 34.1);
tl.set("#e3-chip", { textContent: "Reels que dan hambre" }, 34.1);
tl.fromTo("#e3-reel-img", { scale: 1.0 }, { scale: 1.08, duration: 1.6, ease: "none" }, 34.1);
entra("#e3-reel .reel-texto", 34.25, { y: 40 }, 0.5);
tl.to("#e3-historia", { autoAlpha: 1, duration: 0.3 }, 35.45);
tl.set("#e3-chip", { textContent: "Historias que invitan a encargar" }, 35.45);
tl.from("#e3-vacio", { x: 500, rotate: 20, duration: 0.6 }, 35.55);
salta("#e3-wa", 36.2);
sale("#e3-cel", 36.85, { y: 300 }, 0.3);
sale("#e3-chip", 37.0, { y: -20 }, 0.3);
entra("#e3-semana .panel", 37.25, { y: 80 }, 0.6);
entra("#e3-d1", 37.7, { x: -400, rotate: -6 }, 0.55);
entra("#e3-d2", 38.05, { x: 400, rotate: 6 }, 0.55);
entra("#e3-d3", 38.4, { x: -400, rotate: -6 }, 0.55);
salta("#e3-ofertas", 38.8);
sale("#e3", 40.15, { y: 0 }, 0.4);

// ---------- 4. De Instagram al pedido (40.8 – 53.7) ----------
mostrar("#e4", 40.5);
entra("#e4-titulo", 40.7, { y: 80 }, 0.6);
sale("#e4-titulo", 42.3);
tl.from("#e4-camino", { autoAlpha: 0, duration: 0.3 }, 42.35);
entra("#e4-cel", 42.4, { y: 700 }, 0.8);
entra("#e4-ejemplo", 42.6, { y: 30 }, 0.4);
const activar = (n, t, ancho) => {
  tl.set(`#e4-p${n}`, { attr: { class: "paso activo" } }, t);
  tl.from(`#e4-p${n} i`, { scale: 1.4, duration: 0.4 }, t);
  tl.to("#e4-avance", { width: ancho, duration: 0.5 }, t);
};
activar(1, 42.55, 0);
tl.set(["#e4-web", "#e4-lista", "#e4-chat"], { autoAlpha: 0 }, 0);
tl.fromTo("#e4-reel img", { scale: 1 }, { scale: 1.08, duration: 3, ease: "none" }, 42.5);
tl.fromTo("#e4-t1", { autoAlpha: 1, scale: 0.4 }, { autoAlpha: 0, scale: 1.3, duration: 0.6, ease: "power1.out" }, 44.85);
tl.to("#e4-web", { autoAlpha: 1, duration: 0.25 }, 45.45);
activar(2, 45.5, 250);
tl.fromTo("#e4-t2", { autoAlpha: 1, scale: 0.4 }, { autoAlpha: 0, scale: 1.3, duration: 0.6, ease: "power1.out" }, 46.2);
tl.to("#e4-lista", { autoAlpha: 1, duration: 0.25 }, 46.6);
tl.from("#e4-lista .sucursal", { autoAlpha: 0, x: 60, duration: 0.3, stagger: 0.06 }, 46.65);
tl.set("#e4-gari", { attr: { class: "sucursal elegida" } }, 47.75);
tl.from("#e4-gari", { scale: 1.08, duration: 0.4 }, 47.75);
tl.to("#e4-chat", { autoAlpha: 1, duration: 0.25 }, 48.8);
activar(3, 48.85, 500);
tl.from("#e4-chat .burbuja", { autoAlpha: 0, y: 30, duration: 0.3 }, 48.9);
const mensaje = "¡Hola! Quiero encargar 2 kg de matambre y 3 kg de vacío para el 24. Lo retiro a la mañana.";
const escribir = { n: 0 };
tl.to(escribir, {
  n: mensaje.length, duration: 1.4, ease: "none",
  onUpdate: () => { document.getElementById("e4-msj").textContent = mensaje.slice(0, Math.round(escribir.n)); },
}, 48.95);
tl.to("#e4-check", { opacity: 1, duration: 0.2 }, 50.4);
activar(4, 50.8, 750);
tl.to("#e4-ejemplo", { autoAlpha: 0, duration: 0.2 }, 50.7);
entra("#e4-ticket", 50.8, { y: 260 }, 0.6);
salta("#e4-c1", 52.1);
salta("#e4-c2", 52.95);
sale("#e4", 53.75, { y: 0 }, 0.4);

// ---------- 5. Las fiestas (54.4 – 74.7) ----------
tl.to("#noche", { opacity: 1, duration: 1.2, ease: "power1.inOut" }, 53.9);
tl.to("#guirnalda", { opacity: 1, duration: 0.6 }, 54.2);
tl.set("#focos", { opacity: 0 }, 0);
tl.set("#focos", { opacity: 1 }, 54.3);
tl.to(".foco", { opacity: 1, duration: 0.25, stagger: 0.07, ease: "power1.out" }, 54.4);
tl.to("#bokeh", { opacity: 1, duration: 1.5 }, 54.6);
tl.to("#bokeh i", { y: -120, duration: 20, ease: "none", stagger: 0.05 }, 54.6);
// Titileo de las luces durante toda la escena
tl.to(".foco", { opacity: 0.55, duration: 0.7, yoyo: true, repeat: 23, ease: "sine.inOut", stagger: { each: 0.18, from: "random" } }, 56);
mostrar("#e5", 54.3);
entra("#e5-chip", 55.5, { y: -30 }, 0.5);
entra("#e5-titulo", 57.1, { y: 140, rotate: 4 }, 0.7);
tl.to("#e5-titulo", { y: -120, scale: 0.78, transformOrigin: "left top", duration: 0.7, ease: "power2.inOut" }, 59.3);
tl.to("#e5-chip", { autoAlpha: 0, duration: 0.3 }, 59.3);
entra("#e5-f1", 59.65, { x: 500 }, 0.55);
entra("#e5-f2", 62.05, { x: 500 }, 0.55);
entra("#e5-f3", 64.5, { x: 500 }, 0.55);
entra("#e5-propio", 66.75, { y: 30 }, 0.5);
salta("#e5-m1", 68.3);
salta("#e5-m2", 68.95);
salta("#e5-m3", 69.7);
entra("#e5-prepara", 71.55, { y: 120 }, 0.6);
sale("#e5", 74.75, { y: 0 }, 0.4);
tl.to("#focos", { opacity: 0, duration: 0.6 }, 74.9);
tl.to(["#noche", "#bokeh", "#guirnalda"], { opacity: 0, duration: 1.0, ease: "power1.inOut" }, 75.0);

// ---------- 6. Después de las fiestas (75.4 – 86.6) ----------
mostrar("#e6", 75.2);
entra("#e6-sigue", 75.4, { y: 80 }, 0.6);
tl.from("#e6-sigue2", { autoAlpha: 0, x: -40, duration: 0.5 }, 77.0);
salta("#e6-mkt", 78.15, { rotate: -12 });
tl.from("#e6-meses div", { autoAlpha: 0, y: 50, scale: 0.85, duration: 0.4, stagger: 0.12, ease: "back.out(1.6)" }, 78.6);
tl.from("#e6-meses div i", { scaleX: 0, transformOrigin: "left", duration: 0.35, stagger: 0.1 }, 80.3);
entra("#e6-ley", 80.6, { y: 30 }, 0.5);
salta("#e6-r1", 82.85);
salta("#e6-r2", 84.4);
sale("#e6", 86.65, { y: 0 }, 0.4);

// ---------- 7. Lo que se gana y cierre (87.3 – 104.5) ----------
mostrar("#e7", 87.0);
entra("#e7-g1", 87.25, { x: -300 }, 0.55);
entra("#e7-g2", 88.65, { x: -300 }, 0.55);
entra("#e7-g3", 90.2, { x: -300 }, 0.55);
sale(["#e7-g1", "#e7-g2", "#e7-g3"], 92.75, { y: -60, stagger: 0.06 }, 0.3);
entra("#e7-ya", 93.05, { y: 160, rotate: 5 }, 0.65);
tl.from("#e7-ya2", { autoAlpha: 0, scale: 0.5, ease: "back.out(2)", duration: 0.5 }, 95.05);
sale("#e7-ya", 96.4, { y: -80 }, 0.35);
tl.from("#e7-logo", { autoAlpha: 0, y: -80, scale: 0.9, duration: 0.8 }, 96.65);
entra("#e7-hero", 98.25, { y: 100 }, 0.7);
tl.from("#e7-ig", { autoAlpha: 0, y: 24, duration: 0.5 }, 100.1);
tl.from("#e7-user", { autoAlpha: 0, y: 24, duration: 0.5 }, 100.7);
tl.to({}, { duration: 0.1 }, DURACION - 0.1);

window.DURACION = DURACION;
window.irA = (s) => { tl.seek(s, false); };
window.listo = Promise.all([
  document.fonts.ready,
  ...[...document.images].map((im) => (im.complete ? Promise.resolve() : new Promise((r) => { im.onload = im.onerror = r; }))),
]);
