# Web del GEC · Universidad de Alcalá

Web del **Grupo de Electromagnetismo Computacional (GEC)** de la Universidad de Alcalá, pensada para publicarse con GitHub Pages.

Es una web estática generada: un script sin dependencias (`build.js`, Node 18 o superior) crea en `docs/` un HTML por página y por ficha de cada integrante, con su propia dirección, título, descripción y datos estructurados (schema.org), además de `sitemap.xml` y `robots.txt`. Así los buscadores indexan cada página por separado.

## Estructura

| Ruta | Contenido |
|---|---|
| `src/data.js` | **Todo el contenido**: grupo, líneas, integrantes, proyectos, publicaciones, transferencia (incluida la EBT newFASANT), formación y contacto. También la dirección pública de la web (`grupo.url`). |
| `src/plantillas.js` | Plantillas HTML de cada página. |
| `src/styles.css`, `src/main.js` | Diseño y el poco JavaScript del navegador (menú en móvil y filtro de publicaciones). |
| `src/img/` | Logos del GEC (`logo_gec.svg`, `logo_gec_oscuro.svg`, `logo_gec_mark.svg`) y de la Universidad de Alcalá. |
| `build.js` | Genera la web en `docs/`. |
| `docs/` | **Web generada; no se edita a mano.** Es la carpeta que publica GitHub Pages. |

Páginas: `/`, `/investigacion/`, `/proyectos/`, `/produccion/`, `/transferencia/`, `/integrantes/`, `/integrantes/<nombre>/` (una por persona), `/formacion/` y `/contacto/`.

## Cómo actualizar

1. Editar `src/data.js`:
   - **Personas:** entrada en `integrantes`. `categoria` puede ser `"investigador"`, `"doctorando"` o `"colaborador"`. Para una ficha con biografía, añadir `bio: ["párrafo 1", "párrafo 2"]`.
   - **Artículos:** entrada en `publicaciones` (con `doi`, sin el prefijo `https://doi.org/`).
   - **Proyectos:** entrada en `proyectos` (`tipo`: `"Proyecto competitivo"`, `"Contrato de I+D"` o `"Infraestructura"`).
2. Generar la web:
   ```bash
   node build.js
   ```
3. Subir los cambios (incluida la carpeta `docs/`) con git, o con el script `publicar.py`, que regenera la web y la sube con la CLI de GitHub (`gh`) sin necesidad de git:
   ```bash
   python3 publicar.py "Mensaje del cambio"
   ```
   GitHub Pages publica los cambios en uno o dos minutos.

## Verla en local

```bash
node build.js && python3 -m http.server 8765 --directory docs
```

y abrir http://localhost:8765.

## Publicar con GitHub Pages

1. Subir esta carpeta a un repositorio de GitHub (rama `main`).
2. En el repositorio: *Settings → Pages → Build and deployment → Source: Deploy from a branch*, rama `main`, carpeta **`/docs`**.
3. Comprobar que `grupo.url` en `src/data.js` coincide con la dirección final (por defecto `https://lorenalozano.github.io/web-gec/`) y volver a generar si cambia.
4. Dar de alta la web en [Google Search Console](https://search.google.com/search-console) y enviar `sitemap.xml`.

**Dominio propio** (por ejemplo, uno de la UAH): crear `src/CNAME` con el dominio, poner esa dirección en `grupo.url`, volver a generar y configurar el DNS según la documentación de GitHub Pages.

## Fuentes de los datos

Fichas, cargos, tesis, identificadores (ORCID, Scopus, Web of Science, Google Scholar, Dialnet) y financiación: [portal científico de la UAH](https://portalcientifico.uah.es/grupos/9631/detalle), consultado el 3 de diciembre de 2026.

## Diseño

Identidad propia: azul noche con la malla de triángulos (la simulación numérica) y los frentes de onda del logo del GEC. Tipografías Space Grotesk, IBM Plex Sans e IBM Plex Mono (Google Fonts). El logo de la Universidad de Alcalá procede de www.uah.es.
