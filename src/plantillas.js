// Plantillas de la web del GEC. build.js las usa para generar un HTML estático por
// página (y por ficha), con su propia dirección, título, descripción y datos
// estructurados, para que los buscadores indexen cada página por separado.

const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const enlaceExt = (url, texto) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(texto || url)}</a>`;
const doi = (d) => enlaceExt("https://doi.org/" + d, "https://doi.org/" + d);
const dos = (n) => String(n).padStart(2, "0");
const sec = (n, titulo) => `<div class="sec"><span class="sec__n">${dos(n)}</span><h2>${esc(titulo)}</h2></div>`;
const recorta = (t, n = 158) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)) + "…");

// Marca del GEC: malla de triángulos que emite frentes de onda
const marca = (clase) => `
    <svg class="${clase}" viewBox="5 2 53 51" aria-hidden="true">
      <g stroke="#0a1630" stroke-width="1.2" stroke-linejoin="round">
        <path d="M22 38 L36 38 L29 50.1 Z" fill="#2f63d6"/><path d="M22 38 L29 50.1 L15 50.1 Z" fill="#4f86f0"/>
        <path d="M22 38 L15 50.1 L8 38 Z" fill="#2f63d6"/><path d="M22 38 L8 38 L15 25.9 Z" fill="#4f86f0"/>
        <path d="M22 38 L15 25.9 L29 25.9 Z" fill="#2f63d6"/><path d="M22 38 L29 25.9 L36 38 Z" fill="#4f86f0"/>
      </g>
      <g fill="none" stroke-linecap="round" stroke-width="3.6">
        <path class="o o1" d="M25.5 18.3 A20 20 0 0 1 41.7 34.5" stroke="#7fb2ff"/>
        <path class="o o2" d="M26.7 11.4 A27 27 0 0 1 48.6 33.3" stroke="#c9dcff"/>
        <path class="o o3" d="M27.9 4.5 A34 34 0 0 1 55.5 32.1" stroke="#3fd1c4"/>
      </g>
    </svg>`;

// Huella de estilos y script: cambia cuando cambian, así el navegador no usa una copia vieja
const VERSION = require("crypto").createHash("sha1")
  .update(["styles.css", "main.js"].map((f) => require("fs").readFileSync(require("path").join(__dirname, f))).join("")).digest("hex").slice(0, 8);

function generar(D) {
  const G = D.grupo;
  const C = G.contacto;
  const URL_SITIO = G.url.endsWith("/") ? G.url : G.url + "/";

  const secciones = [
    { ruta: "",               menu: "Inicio" },
    { ruta: "investigacion/", menu: "Investigación",         eyebrow: "Investigación", titulo: "Líneas de investigación",        sub: "Métodos numéricos rigurosos y asintóticos, computación de alto rendimiento e inteligencia artificial." },
    { ruta: "proyectos/",     menu: "Proyectos y contratos", eyebrow: "Financiación",  titulo: "Proyectos y contratos",          sub: "Proyectos competitivos, contratos de I+D con la industria e infraestructura." },
    { ruta: "produccion/",    menu: "Producción científica", eyebrow: "Publicaciones", titulo: "Producción científica",          sub: "Artículos en revistas internacionales de los miembros del grupo." },
    { ruta: "transferencia/", menu: "Transferencia",         eyebrow: "Transferencia", titulo: "Del laboratorio a la industria", sub: D.transferencia.texto },
    { ruta: "integrantes/",   menu: "Integrantes",           eyebrow: "Equipo",        titulo: "Integrantes",                    sub: "Investigadores e investigadoras del " + G.siglas + "." },
    { ruta: "formacion/",     menu: "Formación",             eyebrow: "Formación",     titulo: "Tesis y formación",              sub: D.formacion.texto },
    { ruta: "contacto/",      menu: "Contacto",              eyebrow: "Contacto",      titulo: "Hablemos",                       sub: "Colaboraciones, contratos, tesis y trabajos de fin de grado y de máster." }
  ];

  // ---------- Esqueleto común ----------
  function pagina({ base, ruta, activo, titulo, descripcion, hero, cuerpo, jsonld, canonica = true, tipo = "website" }) {
    const raiz = base || "./";
    const url = URL_SITIO + ruta;
    const nav = secciones.map((s) => `<a href="${raiz}${s.ruta}"${s.ruta === activo ? ' class="activo" aria-current="page"' : ""}>${s.menu}</a>`).join("");
    const ld = jsonld ? `\n  <script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, "\\u003c")}</script>` : "";
    return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(descripcion)}">
  ${canonica ? `<link rel="canonical" href="${esc(url)}">` : `<meta name="robots" content="noindex">`}
  <meta name="theme-color" content="#0a1630">
  <meta property="og:type" content="${tipo}">
  <meta property="og:site_name" content="${esc(G.siglas)} · ${esc(G.universidad)}">
  <meta property="og:title" content="${esc(titulo)}">
  <meta property="og:description" content="${esc(descripcion)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:locale" content="es_ES">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="icon" href="${raiz}img/logo_gec_mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${raiz}styles.css?v=${VERSION}">${ld}
</head>
<body>
  <a class="saltar" href="#main">Ir al contenido</a>
  <header class="topbar">
    <div class="topbar__inner">
      <a class="brand" href="${raiz}" aria-label="${esc(G.siglas)}, inicio">${marca("brand__logo")}
        <span class="brand__text"><strong>${esc(G.siglas)}</strong><small>Electromagnetismo<br>Computacional</small></span>
      </a>
      <a class="brand__uni" href="https://www.uah.es" target="_blank" rel="noopener">
        <img src="${raiz}img/logo_uah_blanco.png" alt="Universidad de Alcalá" width="121" height="32">
      </a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span><b>Menú</b></button>
      <nav id="nav" class="nav" aria-label="Principal">${nav}</nav>
    </div>
  </header>

  <section class="hero${hero.clase ? " " + hero.clase : ""}">${hero.html}</section>

  <main id="main">${cuerpo}</main>

  <footer class="footer">
    <div class="footer__inner">
      <div class="pie-marca">${marca("")}<div><strong>${esc(G.siglas)}</strong><br>${esc(G.nombre)}<br>${esc(G.universidad)}</div></div>
      <div><h4>Contacto</h4>${C.correo ? `<a href="mailto:${esc(C.correo)}">${esc(C.correo)}</a><br>` : ""}${esc(C.direccion[1])}<br>${esc(C.direccion[3])}</div>
      <div><h4>Enlaces</h4>${enlaceExt(G.webInstitucional, "Página del grupo en la UAH")}<br>${enlaceExt(G.portalCientifico, "Portal científico de la UAH")}</div>
    </div>
  </footer>
  <script src="${raiz}main.js?v=${VERSION}" defer></script>
</body>
</html>
`;
  }

  const heroSimple = (eyebrow, titulo, sub) => ({
    html: `<div class="hero__inner"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(titulo)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ""}</div>`
  });

  // ---------- Bloques reutilizables ----------
  function listaPublicaciones(pubs, conFiltro) {
    return `<ul class="lista">${pubs.map((p) => `
      <li${conFiltro ? ` data-anio="${p.anio}"` : ""}><span class="anio">${p.anio}</span><div><div class="t">${esc(p.titulo)}</div>
      <div class="meta">${p.autores ? esc(p.autores) + ". " : ""}<em>${esc(p.revista || p.congreso)}</em>.${p.doi ? " DOI: " + doi(p.doi) : ""}</div></div></li>`).join("")}</ul>`;
  }

  function bloqueEBT(n) {
    const E = D.transferencia.ebt;
    return `<section class="ebt"><div class="wrap ebt__inner">
      <div>
        <p class="eyebrow">${n ? dos(n) + " · " : ""}${esc(E.etiqueta)}</p>
        <h2>${esc(E.nombre)} <span>${esc(E.lema)}</span></h2>
        ${E.texto.map((t) => `<p>${esc(t)}</p>`).join("")}
      </div>
      <dl class="ebt__datos">${E.datos.map((d) => `<div><dt>${esc(d.texto)}</dt><dd>${esc(d.valor)}</dd></div>`).join("")}</dl>
    </div></section>`;
  }

  const iniciales = (m) => {
    const [apellidos, nombre] = m.nombre.split(", ");
    return (nombre || "")[0] + (apellidos || "")[0];
  };
  const nombreNatural = (m) => {
    const [apellidos, nombre] = m.nombre.split(", ");
    return (nombre ? nombre + " " : "") + apellidos;
  };

  function tarjetaIntegrante(m, base) {
    return `<a class="card persona" href="${base}integrantes/${m.slug}/">
      <div class="hex" aria-hidden="true">${esc(iniciales(m))}</div>
      <div>${m.rol ? `<span class="rol">${esc(m.rol)}</span>` : ""}<h3>${esc(m.nombre)}</h3><div class="meta">${esc(m.cargo)}</div></div>
      <span class="ver" aria-hidden="true">→</span></a>`;
  }

  // ---------- Datos estructurados (schema.org) ----------
  const organizacion = {
    "@type": "ResearchOrganization",
    "@id": URL_SITIO + "#grupo",
    name: G.nombre,
    alternateName: [G.siglas, G.nombreEn],
    url: URL_SITIO,
    logo: URL_SITIO + "img/logo_gec_mark.svg",
    email: C.correo || undefined,
    description: G.lema,
    foundingDate: "2019-11-01",
    parentOrganization: { "@type": "CollegeOrUniversity", name: G.universidad, url: "https://www.uah.es" },
    address: { "@type": "PostalAddress", streetAddress: C.direccion[2], postalCode: "28805", addressLocality: "Alcalá de Henares", addressRegion: "Madrid", addressCountry: "ES" },
    sameAs: [G.webInstitucional, G.portalCientifico],
    knowsAbout: D.lineas.map((l) => l.titulo)
  };

  function personaLD(m) {
    const I = m.ids || {};
    const sameAs = [
      m.web,
      I.orcid && "https://orcid.org/" + I.orcid,
      I.scopus && "https://www.scopus.com/authid/detail.url?authorId=" + I.scopus,
      I.wos && "https://www.webofscience.com/wos/author/record/" + I.wos,
      I.scholar && "https://scholar.google.com/citations?user=" + I.scholar,
      I.dialnet && "https://dialnet.unirioja.es/servlet/autor?codigo=" + I.dialnet,
      m.portal && `https://portalcientifico.uah.es/investigadores/${m.portal}/detalle`
    ].filter(Boolean);
    return {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      mainEntity: {
        "@type": "Person",
        name: nombreNatural(m),
        jobTitle: m.cargo,
        email: m.email || undefined,
        affiliation: { "@type": "ResearchOrganization", "@id": URL_SITIO + "#grupo", name: G.nombre },
        worksFor: { "@type": "CollegeOrUniversity", name: G.universidad },
        sameAs: sameAs.length ? sameAs : undefined
      }
    };
  }

  // ---------- Páginas ----------
  const salida = [];
  const anadir = (ruta, html, opciones = {}) => salida.push({ ruta, html, ...opciones });
  const baseDe = (ruta) => "../".repeat(ruta.split("/").filter(Boolean).length);
  const tituloDe = (t) => `${t} | ${G.siglas} · ${G.universidad}`;

  // Inicio
  (() => {
    const base = "";
    const cuerpo = `
      <section class="cifras-banda"><div class="wrap">${G.cifras.map((c) => `<div class="c"><strong>${esc(c.valor)}</strong><span>${esc(c.texto)}</span></div>`).join("")}</div></section>
      <div class="wrap">
        <section class="bloque">
          ${sec(1, "El grupo")}
          <p class="lead">${esc(G.presentacion[0])}</p>
          ${G.presentacion.slice(1).map((p) => `<p class="intro">${esc(p)}</p>`).join("")}
          <dl class="datos">
            <div><dt>Responsable</dt><dd>${esc(G.responsable)}</dd></div>
            <div><dt>Reconocimiento</dt><dd>${esc(G.reconocimiento)}</dd></div>
            <div><dt>Constituido</dt><dd>${esc(G.constituido)}<br><span class="meta">Departamento de ${esc(G.departamento)}</span></dd></div>
          </dl>
        </section>
        <section class="bloque">
          ${sec(2, "Líneas de investigación")}
          <div class="grid">${D.lineas.map((l, i) => `<a class="card linea" href="investigacion/"><span class="num">${dos(i + 1)}</span><h3>${esc(l.titulo)}</h3><p>${esc(l.texto.split(". ")[0])}.</p></a>`).join("")}</div>
        </section>
      </div>
      ${bloqueEBT(3)}
      <div class="wrap">
        <section class="bloque">
          ${sec(4, "Publicaciones recientes")}
          ${listaPublicaciones(D.publicaciones.slice(0, 3))}
          <p><a class="mono" href="produccion/">Ver toda la producción científica →</a></p>
        </section>
      </div>`;
    const hero = {
      clase: "hero--inicio",
      html: `<div class="hero__inner">
        <div>
          <p class="eyebrow">${esc(G.siglas)} · ${esc(G.universidad)}</p>
          <h1>Grupo de <em>Electromagnetismo</em> Computacional</h1>
          <p class="sub">${esc(G.lema)}.</p>
          <div class="acciones">
            <a class="btn btn--rojo" href="investigacion/">Líneas de investigación →</a>
            <a class="btn btn--linea" href="integrantes/">Conoce al equipo</a>
          </div>
        </div>
        ${marca("marca-grande")}
      </div>`
    };
    anadir("", pagina({
      base, ruta: "", activo: "",
      titulo: `${G.siglas} · ${G.nombre} | ${G.universidad}`,
      descripcion: recorta(`${G.nombre} (${G.siglas}) de la ${G.universidad}: ${G.lema.charAt(0).toLowerCase() + G.lema.slice(1)}. Grupo de Alto Rendimiento de la UAH.`),
      hero, cuerpo,
      jsonld: { "@context": "https://schema.org", ...organizacion }
    }), { prioridad: "1.0" });
  })();

  const seccion = (ruta) => secciones.find((s) => s.ruta === ruta);
  const paginaSeccion = (ruta, cuerpo, descripcion) => {
    const s = seccion(ruta);
    anadir(ruta, pagina({
      base: baseDe(ruta), ruta, activo: ruta,
      titulo: tituloDe(s.menu),
      descripcion: recorta(descripcion || s.sub),
      hero: heroSimple(s.eyebrow, s.titulo, s.sub), cuerpo
    }), { prioridad: "0.8" });
  };

  // Investigación
  paginaSeccion("investigacion/", `<div class="wrap"><section class="bloque">
      <div class="grid">${D.lineas.map((l, i) => `
        <div class="card linea"><span class="num">${dos(i + 1)}</span><h3>${esc(l.titulo)}</h3><p>${esc(l.texto)}</p>
          <div class="tags">${l.etiquetas.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>`).join("")}</div>
      <p class="meta" style="margin-top:28px">Línea registrada en la UAH: ${esc(G.lineaOficial)}</p>
    </section>
    <section class="bloque">${sec(1, "Trayectoria")}
      <div class="grid">${D.trayectoria.map((t) => `<div class="card hito"><h3>${esc(t.titulo)}</h3><p>${esc(t.texto)}</p></div>`).join("")}</div>
    </section>
    <section class="bloque">${sec(2, "Infraestructura")}
      <div class="grid">${D.infraestructura.map((t) => `<div class="card"><h3>${esc(t.titulo)}</h3><p>${esc(t.texto)}</p></div>`).join("")}</div>
    </section></div>`,
    `Líneas de investigación del ${G.siglas} (UAH): ${D.lineas.map((l) => l.titulo.toLowerCase()).join(", ")}.`);

  // Proyectos
  (() => {
    const orden = ["Proyecto competitivo", "Contrato de I+D", "Infraestructura"];
    const nombres = { "Proyecto competitivo": "Proyectos competitivos", "Contrato de I+D": "Contratos de I+D", "Infraestructura": "Infraestructura" };
    const tipos = orden.filter((t) => D.proyectos.some((p) => p.tipo === t));
    paginaSeccion("proyectos/", `<div class="wrap">${tipos.map((t, i) => `
      <section class="bloque">${sec(i + 1, nombres[t])}
        <ul class="proy">${D.proyectos.filter((p) => p.tipo === t).map((p) => `
          <li><div><div class="t">${esc(p.titulo)}</div>
            <div class="meta"><span class="periodo">${esc(p.periodo)}</span>${[
              p.financiador ? esc(p.financiador) : "",
              p.referencia ? "Ref. " + esc(p.referencia) : ""
            ].filter(Boolean).join(" · ")}</div></div></li>`).join("")}</ul>
      </section>`).join("")}
      <p class="meta" style="margin-top:28px">Relación completa en la pestaña de financiación del ${enlaceExt(G.portalCientifico.replace("detalle", "financiacion"), "portal científico de la UAH")}.</p>
    </div>`,
    `Proyectos y contratos del ${G.siglas} (UAH): Cátedra ENIA IA3 con Indra, SIMUVIAL, SMARTSIM y contratos de I+D con Altair sobre algoritmos de electromagnetismo computacional.`);
  })();

  // Producción
  (() => {
    const anios = [...new Set(D.publicaciones.map((p) => p.anio))].sort((a, b) => b - a);
    paginaSeccion("produccion/", `<div class="wrap"><section class="bloque">
      ${sec(1, "Artículos en revistas")}
      <div class="filtros" role="group" aria-label="Filtrar por año"><button class="activo" data-anio="">Todos</button>${anios.map((a) => `<button data-anio="${a}">${a}</button>`).join("")}</div>
      <div id="pubs">${listaPublicaciones(D.publicaciones, true)}</div>
    </section>
    ${[["Preprints", D.preprints], ["Comunicaciones a congresos", D.congresos], ["Libros", D.libros]]
      .filter(([, l]) => l && l.length)
      .map(([t, l], i) => `<section class="bloque">${sec(i + 2, t)}${listaPublicaciones(l)}</section>`).join("")}
    <p class="meta" style="margin-top:28px">La relación completa está en el ${enlaceExt(G.portalCientifico.replace("detalle", "publicaciones"), "portal científico de la UAH")}.</p>
    </div>`,
    `Artículos del ${G.siglas} (UAH) en IEEE Transactions on Antennas and Propagation, IEEE Transactions on Aerospace and Electronic Systems y otras revistas internacionales.`);
  })();

  // Transferencia
  paginaSeccion("transferencia/", bloqueEBT() + `<div class="wrap"><section class="bloque">
      ${sec(1, "Otras vías de transferencia")}
      <div class="grid">${D.transferencia.hitos.map((h) => `<div class="card hito"><h3>${esc(h.titulo)}</h3><p>${esc(h.texto)}</p></div>`).join("")}</div>
    </section>
    ${D.transferencia.clientes ? `<section class="bloque">${sec(2, "Empresas e instituciones")}
      <p class="intro">Empresas e instituciones para las que se han desarrollado y aplicado herramientas de simulación electromagnética.</p>
      <ul class="clientes">${D.transferencia.clientes.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
    </section>` : ""}</div>`,
    `Transferencia del ${G.siglas} (UAH): la EBT newFASANT, adquirida por Altair en 2019, técnicas integradas en Altair Feko y contratos con la industria aeroespacial y de defensa.`);

  // Integrantes
  (() => {
    const base = baseDe("integrantes/");
    const grupos = [["investigador", "Integrantes", ""], ["doctorando", "Doctorandos", "colab"], ["colaborador", "Colaboradores", "colab"]]
      .map(([cat, titulo, clase]) => [titulo, clase, D.integrantes.filter((m) => m.categoria === cat)])
      .filter((g) => g[2].length);
    paginaSeccion("integrantes/", `<div class="wrap">${grupos.map(([titulo, clase, lista], i) => `
      <section class="bloque ${clase}">${sec(i + 1, titulo)}<div class="grid">${lista.map((m) => tarjetaIntegrante(m, base)).join("")}</div></section>`).join("")}</div>`,
      `Integrantes del ${G.siglas} (UAH): ${D.integrantes.filter((m) => m.categoria === "investigador").map(nombreNatural).join(", ")}.`);
  })();

  // Fichas
  for (const m of D.integrantes) {
    const ruta = `integrantes/${m.slug}/`;
    const base = baseDe(ruta);
    const [apellidos, nombre] = m.nombre.split(", ");
    // Autor en las publicaciones: inicial del nombre + primer apellido (p. ej. «E. García»)
    const patron = new RegExp((nombre || "")[0] + "\\.[^,]*" + apellidos.split(" ")[0]);
    const pubs = D.publicaciones.filter((p) => patron.test(p.autores));
    const etiqueta = { investigador: "Integrante", doctorando: "Doctorando", colaborador: "Colaborador" }[m.categoria];
    const I = m.ids || {};
    const perfiles = [
      m.web && enlaceExt(m.web, "Web personal"),
      I.orcid && enlaceExt("https://orcid.org/" + I.orcid, "ORCID"),
      I.scopus && enlaceExt("https://www.scopus.com/authid/detail.url?authorId=" + I.scopus, "Scopus"),
      I.wos && enlaceExt("https://www.webofscience.com/wos/author/record/" + I.wos, "WoS"),
      I.scholar && enlaceExt("https://scholar.google.com/citations?user=" + I.scholar, "Scholar"),
      I.dialnet && enlaceExt("https://dialnet.unirioja.es/servlet/autor?codigo=" + I.dialnet, "Dialnet"),
      m.portal && enlaceExt(`https://portalcientifico.uah.es/investigadores/${m.portal}/detalle`, "Portal UAH")
    ].filter(Boolean);
    const cuerpo = `<div class="wrap">
        <a class="volver" href="../">← Volver a integrantes</a>
        <div class="ficha">
          <aside class="ficha__lado">
            <div class="hex" aria-hidden="true">${esc(iniciales(m))}</div>
            <dl>
              <dt>Cargo</dt><dd>${esc(m.cargo)}</dd>
              ${m.departamento ? `<dt>Departamento</dt><dd>${esc(m.departamento)}</dd>` : ""}
              ${m.area ? `<dt>Área de conocimiento</dt><dd>${esc(m.area)}</dd>` : ""}
              ${m.grupo ? `<dt>Grupo de investigación</dt><dd>${esc(m.grupo)}</dd>` : ""}
              ${m.email ? `<dt>Correo</dt><dd><a href="mailto:${esc(m.email)}">${esc(m.email)}</a></dd>` : ""}
              ${perfiles.length ? `<dt>Perfiles</dt><dd class="perfiles">${perfiles.join("")}</dd>` : ""}
            </dl>
          </aside>
          <div class="ficha__cuerpo">
            ${m.bio ? `<h2>Perfil</h2>` + m.bio.map((p) => `<p>${esc(p)}</p>`).join("") : ""}
            ${m.tesis ? `<h2>Tesis doctoral</h2><p><strong>${esc(m.tesis.titulo)}</strong><br><span class="meta">${esc(m.tesis.universidad)}, ${m.tesis.anio}. Dirigida por ${esc(m.tesis.directores)}.</span></p>` : ""}
            ${m.financiacion ? `<h2>Financiación</h2><div class="mini"><div><strong>${m.financiacion.n}</strong><span>proyectos y contratos</span></div>${m.financiacion.desde ? `<div><strong>${m.financiacion.desde}</strong><span>primer proyecto</span></div>` : ""}</div>
              <p class="meta">Según el ${enlaceExt(`https://portalcientifico.uah.es/investigadores/${m.portal}/financiacion`, "portal científico de la UAH")}.</p>` : ""}
            ${!m.bio && !m.tesis && !m.financiacion ? `<p class="aviso">Ficha individual en preparación.</p>` : ""}
            ${pubs.length ? `<h2>Publicaciones recientes</h2>${listaPublicaciones(pubs)}` : ""}
          </div>
        </div></div>`;
    const desc = m.bio
      ? m.bio[0]
      : `${nombreNatural(m)}: ${m.cargo} en la ${G.universidad}${m.departamento ? " (Departamento de " + m.departamento + ")" : ""}. ${etiqueta} del ${G.siglas}, ${G.nombre}.`;
    anadir(ruta, pagina({
      base, ruta, activo: "integrantes/",
      titulo: tituloDe(nombreNatural(m)),
      descripcion: recorta(desc),
      hero: heroSimple(etiqueta + (m.rol ? " · " + m.rol : ""), nombreNatural(m), m.cargo),
      cuerpo, jsonld: personaLD(m), tipo: "profile"
    }), { prioridad: "0.6" });
  }

  // Formación
  (() => {
    const F = D.formacion;
    paginaSeccion("formacion/", `<div class="wrap">
      <section class="bloque">${sec(1, "Tesis doctorales defendidas")}
        ${F.dirigidas ? `<p class="intro" style="margin-top:0">${esc(F.dirigidas)}</p>` : ""}
        <ul class="lista">${F.tesis.map((t) => `<li><span class="anio">${esc(t.anio)}</span><div><div class="t">${esc(t.titulo || t.autor)}</div><div class="meta">${t.titulo ? esc(t.autor) + " · " : ""}${esc(t.universidad)}${t.directores ? " · Dirigida por " + esc(t.directores) : ""}${t.calificacion ? " · " + esc(t.calificacion) : ""}${t.nota ? " · " + esc(t.nota) : ""}</div></div></li>`).join("")}</ul>
        ${F.egresados ? `<p class="intro" style="margin-top:20px">${esc(F.egresados)}</p>` : ""}
      </section>
      ${F.enCurso.length ? `<section class="bloque">${sec(2, "Tesis en curso")}<ul class="lista">${F.enCurso.map((t) => `<li><span class="anio">—</span><div><div class="t">${esc(t.autor)}</div><div class="meta">${esc(t.texto)}</div></div></li>`).join("")}</ul></section>` : ""}
      ${F.tfg && F.tfg.length ? `<section class="bloque">${sec(3, "Trabajos de fin de grado recientes")}<ul class="lista">${F.tfg.map((t) => `<li><span class="anio">${esc(t.curso.slice(2, 4) + "/" + t.curso.slice(-2))}</span><div><div class="t">${esc(t.titulo)}</div><div class="meta">Universidad de Alcalá · Curso ${esc(t.curso)}</div></div></li>`).join("")}</ul></section>` : ""}
    </div>`);
  })();

  // Contacto
  paginaSeccion("contacto/", `<div class="wrap"><section class="bloque"><div class="contacto">
      <div class="card"><h3>Correo</h3><p class="grande">${C.correo ? `<a href="mailto:${esc(C.correo)}">${esc(C.correo)}</a>` : "Pendiente"}</p>${C.telefono ? `<p>${esc(C.telefono)}</p>` : ""}</div>
      <div class="card"><h3>Dirección</h3><address>${C.direccion.map(esc).join("<br>")}</address></div>
    </div>
    <p class="meta" style="margin-top:22px">${enlaceExt(G.webInstitucional, "Página del grupo en la UAH")} · ${enlaceExt(G.portalCientifico, "Portal científico de la UAH")}</p>
    </section></div>`,
    `Contacto del ${G.nombre} (${G.siglas}): ${C.correo}. ${C.direccion[1]}, ${C.direccion[3]}.`);

  // 404 (GitHub Pages la sirve en cualquier ruta, así que usa rutas absolutas)
  const base404 = new URL(URL_SITIO).pathname;
  salida.push({
    archivo: "404.html",
    html: pagina({
      base: base404, ruta: "404.html", activo: null, canonica: false,
      titulo: tituloDe("Página no encontrada"),
      descripcion: "La página que buscas no existe.",
      hero: heroSimple("Error 404", "Página no encontrada", "La dirección no existe o ha cambiado."),
      cuerpo: `<div class="wrap"><section class="bloque"><p class="intro">Puedes volver a la <a href="${base404}">portada del ${esc(G.siglas)}</a> o ir a <a href="${base404}integrantes/">integrantes</a>.</p></section></div>`
    })
  });

  return { paginas: salida, url: URL_SITIO };
}

module.exports = { generar };
