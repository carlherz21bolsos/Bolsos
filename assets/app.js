/* =====================================================================
   Lógica de la página. No necesitas editar este archivo:
   los datos se cambian en configuracion.js y productos.js
   ===================================================================== */
(function () {
  "use strict";

  const cfg = typeof TIENDA !== "undefined" ? TIENDA : {};
  const productos = typeof PRODUCTOS !== "undefined" && Array.isArray(PRODUCTOS) ? PRODUCTOS : [];

  // ---------- WhatsApp ----------
  const numero = String(cfg.whatsapp || "").replace(/\D/g, "");
  const linkWhatsApp = (mensaje) =>
    "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje || "");

  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.href = linkWhatsApp(cfg.mensajeGeneral);
  });

  // ---------- Instagram ----------
  document.querySelectorAll("[data-instagram]").forEach((el) => {
    if (cfg.instagram) el.href = cfg.instagram;
    else el.remove();
  });

  // ---------- Nombre de la tienda ----------
  if (cfg.nombre) {
    document.querySelectorAll("[data-nombre-tienda]").forEach((el) => (el.textContent = cfg.nombre));
  }
  document.getElementById("anio").textContent = new Date().getFullYear();

  // ---------- Imágenes de fondo ----------
  document.querySelectorAll("[data-fondo]").forEach((el) => {
    const src = cfg[el.dataset.fondo];
    if (src) el.style.backgroundImage = 'url("' + encodeURI(src) + '")';
  });

  // ---------- Catálogo ----------
  const escapar = (t) =>
    String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const grid = document.getElementById("catalogo");
  const filtros = document.getElementById("filtros");

  const categorias = ["Todos", ...new Set(productos.map((p) => (p.categoria || "").trim()).filter(Boolean))];

  function tarjeta(p, i) {
    const mensaje = (cfg.mensajeProducto || "Hola, me interesa el bolso {producto}.")
      .replace(/\{producto\}/g, p.nombre || "")
      .replace(/\{precio\}/g, p.precio || "");
    const etiqueta = p.agotado
      ? '<span class="tag tag-out">Agotado</span>'
      : p.etiqueta ? '<span class="tag">' + escapar(p.etiqueta) + "</span>" : "";

    // Fotos: acepta "imagenes: [...]" o el formato antiguo "imagen" / "imagen2"
    const fotos = (Array.isArray(p.imagenes) && p.imagenes.length ? p.imagenes : [p.imagen, p.imagen2]).filter(Boolean);
    const n = fotos.length;
    const flecha = (d) => '<svg viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
    const controles = n > 1
      ? '<span class="car-count">1 / ' + n + "</span>" +
        '<button class="car-btn car-prev" type="button" aria-label="Foto anterior">' + flecha("M15 5l-7 7 7 7") + "</button>" +
        '<button class="car-btn car-next" type="button" aria-label="Foto siguiente">' + flecha("M9 5l7 7-7 7") + "</button>" +
        '<div class="car-dots">' + fotos.map((_, k) => "<span" + (k ? "" : ' class="on"') + "></span>").join("") + "</div>"
      : "";

    return (
      '<article class="card' + (p.agotado ? " is-out" : "") + '" style="animation-delay:' + Math.min(i, 8) * 60 + 'ms">' +
        '<div class="card-img">' + etiqueta +
          '<div class="car' + (n > 1 ? " car-multi" : "") + '" data-i="0" data-n="' + n + '">' +
            '<div class="car-track">' +
              fotos.map((src, k) =>
                '<img src="' + escapar(src) + '" alt="' + escapar(p.nombre) + (n > 1 ? " foto " + (k + 1) : "") +
                '" loading="lazy" onerror="this.classList.add(\'roto\')">'
              ).join("") +
            "</div>" +
          "</div>" +
          controles +
        "</div>" +
        '<div class="card-body">' +
          '<span class="card-cat">' + escapar(p.categoria) + "</span>" +
          '<h3 class="card-name">' + escapar(p.nombre) + "</h3>" +
          '<span class="card-price">' + escapar(p.precio) + "</span>" +
          '<a class="card-wa" href="' + linkWhatsApp(mensaje) + '" target="_blank" rel="noopener">' +
            '<svg class="ico"><use href="#i-wa"/></svg>' + (p.agotado ? "Avisarme" : "Consultar") +
          "</a>" +
        "</div>" +
      "</article>"
    );
  }

  function mostrar(categoria) {
    const lista = categoria === "Todos" ? productos : productos.filter((p) => (p.categoria || "").trim() === categoria);
    grid.innerHTML = lista.length
      ? lista.map(tarjeta).join("")
      : '<p class="empty">Pronto tendremos nuevos modelos en esta categoría.</p>';
  }

  filtros.innerHTML = categorias
    .map((c, i) => '<button class="chip' + (i === 0 ? " active" : "") + '" role="tab" data-cat="' + escapar(c) + '">' + escapar(c) + "</button>")
    .join("");
  if (categorias.length <= 2) filtros.style.display = "none";

  filtros.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    filtros.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    mostrar(btn.dataset.cat);
  });

  mostrar("Todos");

  // ---------- Carrusel de fotos en cada producto ----------
  function moverCarrusel(caja, paso) {
    const car = caja.querySelector(".car");
    const n = Number(car.dataset.n);
    if (n < 2) return;
    const i = (Number(car.dataset.i) + paso + n) % n;
    car.dataset.i = i;
    car.querySelector(".car-track").style.transform = "translateX(-" + i * 100 + "%)";
    caja.querySelectorAll(".car-dots span").forEach((d, k) => d.classList.toggle("on", k === i));
    const contador = caja.querySelector(".car-count");
    if (contador) contador.textContent = i + 1 + " / " + n;
  }

  grid.addEventListener("click", (e) => {
    const caja = e.target.closest(".card-img");
    if (!caja) return;
    if (e.target.closest(".car-prev")) moverCarrusel(caja, -1);
    else if (e.target.closest(".car-next")) moverCarrusel(caja, 1);
    else if (e.target.closest(".car")) abrirVisor(caja);
  });

  let toqueX = null;
  grid.addEventListener("touchstart", (e) => {
    toqueX = e.target.closest(".card-img") ? e.touches[0].clientX : null;
  }, { passive: true });
  grid.addEventListener("touchend", (e) => {
    if (toqueX === null) return;
    const dx = e.changedTouches[0].clientX - toqueX;
    toqueX = null;
    const caja = e.target.closest(".card-img");
    if (caja && Math.abs(dx) > 40) {
      moverCarrusel(caja, dx < 0 ? 1 : -1);
      e.preventDefault(); // evita que el deslizamiento cuente también como clic
    }
  });

  // ---------- Visor de fotos en pantalla completa ----------
  const visor = document.getElementById("visor");
  const vImg = visor.querySelector(".lb-img");
  const vNombre = visor.querySelector(".lb-name");
  const vContador = visor.querySelector(".lb-count");
  const vMiniaturas = visor.querySelector(".lb-thumbs");
  let vFotos = [];
  let vIndice = 0;
  let vCajaOrigen = null;

  function mostrarFotoVisor(i) {
    vIndice = (i + vFotos.length) % vFotos.length;
    vImg.classList.remove("lb-in");
    void vImg.offsetWidth; // reinicia la animación de entrada
    vImg.src = vFotos[vIndice];
    vImg.alt = vNombre.textContent + " foto " + (vIndice + 1);
    vImg.classList.add("lb-in");
    vContador.textContent = vFotos.length > 1 ? vIndice + 1 + " / " + vFotos.length : "";
    vMiniaturas.querySelectorAll("button").forEach((b, k) => b.classList.toggle("on", k === vIndice));
  }

  function abrirVisor(caja) {
    const car = caja.querySelector(".car");
    vFotos = [...car.querySelectorAll(".car-track img")].map((img) => img.getAttribute("src"));
    if (!vFotos.length) return;
    vCajaOrigen = caja;
    vNombre.textContent = caja.closest(".card").querySelector(".card-name").textContent;
    const varias = vFotos.length > 1;
    visor.classList.toggle("lb-single", !varias);
    vMiniaturas.innerHTML = varias
      ? vFotos.map((src, k) => '<button type="button" aria-label="Ver foto ' + (k + 1) + '"><img src="' + escapar(src) + '" alt=""></button>').join("")
      : "";
    mostrarFotoVisor(Number(car.dataset.i) || 0);
    visor.hidden = false;
    requestAnimationFrame(() => visor.classList.add("open"));
    document.body.style.overflow = "hidden";
    visor.querySelector(".lb-close").focus({ preventScroll: true });
  }

  function cerrarVisor() {
    visor.classList.remove("open");
    document.body.style.overflow = "";
    // deja el carrusel de la tarjeta en la misma foto que se estaba viendo
    if (vCajaOrigen) {
      const car = vCajaOrigen.querySelector(".car");
      moverCarrusel(vCajaOrigen, vIndice - Number(car.dataset.i));
    }
    setTimeout(() => { if (!visor.classList.contains("open")) visor.hidden = true; }, 300);
  }

  visor.addEventListener("click", (e) => {
    if (e.target.closest(".lb-prev")) mostrarFotoVisor(vIndice - 1);
    else if (e.target.closest(".lb-next")) mostrarFotoVisor(vIndice + 1);
    else if (e.target.closest(".lb-thumbs button")) {
      mostrarFotoVisor([...vMiniaturas.children].indexOf(e.target.closest("button")));
    } else if (e.target.closest(".lb-close") || !e.target.closest(".lb-img, .lb-thumbs, .lb-info")) cerrarVisor();
  });

  document.addEventListener("keydown", (e) => {
    if (visor.hidden) return;
    if (e.key === "Escape") cerrarVisor();
    else if (e.key === "ArrowLeft") mostrarFotoVisor(vIndice - 1);
    else if (e.key === "ArrowRight") mostrarFotoVisor(vIndice + 1);
  });

  let visorX = null;
  visor.addEventListener("touchstart", (e) => { visorX = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener("touchend", (e) => {
    if (visorX === null) return;
    const dx = e.changedTouches[0].clientX - visorX;
    visorX = null;
    if (Math.abs(dx) > 40 && vFotos.length > 1) {
      mostrarFotoVisor(vIndice + (dx < 0 ? 1 : -1));
      e.preventDefault();
    }
  });

  // ---------- Menú en celular ----------
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => {
    const abierto = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", abierto);
  });
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // ---------- Animación al hacer scroll ----------
  const elementos = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
      }),
      { threshold: 0.12 }
    );
    elementos.forEach((el) => obs.observe(el));
  } else {
    elementos.forEach((el) => el.classList.add("visible"));
  }
})();
