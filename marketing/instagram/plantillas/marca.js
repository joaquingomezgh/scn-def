// Dibuja el sello redondo de la marca («Carnes de primera calidad ★ Carnicería» alrededor y el nombre en el centro)
// dentro de cada <div class="sello"></div>. Va en línea, no como <img>, para que use la letra Archivo de la página.
document.querySelectorAll(".sello:empty").forEach((el, i) => {
  const id = `arco-sello-${i}`;
  el.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true">
    <defs><path id="${id}" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs>
    <circle cx="100" cy="100" r="96" fill="none" stroke="#a3162e" stroke-width="3"/>
    <circle cx="100" cy="100" r="54" fill="none" stroke="#a3162e" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>
    <text font-family="Archivo" font-weight="800" font-size="17" fill="#a3162e"><textPath href="#${id}" textLength="458" lengthAdjust="spacing">CARNES DE PRIMERA CALIDAD ★ CARNICERÍA ★</textPath></text>
    <text x="100" y="94" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="9.5" letter-spacing="1.6" fill="#6e625d">SUPER CARNES</text>
    <text x="100" y="116" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="20" fill="#2b2220" style="font-variation-settings:'wdth' 125">NÉSTOR</text>
  </svg>`;
});
