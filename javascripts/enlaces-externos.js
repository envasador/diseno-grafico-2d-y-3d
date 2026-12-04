// Abre en una pestaña nueva los enlaces que salen de la web del curso
// (y los PDF propios), para que el alumnado no pierda la página de apuntes.
function abrirEnlacesExternos() {
  document.querySelectorAll(".md-content a[href]").forEach((enlace) => {
    const url = new URL(enlace.href, location.href);
    const esExterno = url.origin !== location.origin;
    const esPdf = url.pathname.toLowerCase().endsWith(".pdf");
    if (esExterno || esPdf) {
      enlace.target = "_blank";
      enlace.rel = "noopener noreferrer";
    }
  });
}

if (typeof document$ !== "undefined") {
  document$.subscribe(abrirEnlacesExternos);
} else {
  document.addEventListener("DOMContentLoaded", abrirEnlacesExternos);
}
