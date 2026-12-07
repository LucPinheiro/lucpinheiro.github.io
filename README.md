# Luciana Pinheiro · Portfolio

Sitio estático multipágina (HTML5 + CSS3 + Bootstrap 5.3 + Bootstrap Icons + JavaScript vanilla), en 4 idiomas (ES / EN / PT-BR / FR). Sin build: se sube tal cual a GitHub Pages → https://lucpinheiro.github.io/

## Páginas
| Archivo | Contenido |
|---|---|
| `index.html` | One-page principal: hero, Odoo, IA, Data & ML, proyectos (filtro + modal), stack, diseño y marketing, experiencia, formación que imparto, formación académica, contacto |
| `odoo.html` | Portfolio Odoo completo: consultoría, desarrollo, integraciones, 12 módulos, implantaciones |
| `ai.html` | IA y Automatización: proyectos, conceptos (RAG, MCP, SDD), casos de uso, stack de herramientas |
| `training.html` | Catálogo de formación (12 programas) + detalle por área, roadmaps y experiencia como formadora |
| `training-digital-transformation.html` | Curso de Transformación Digital + formulario de presupuesto (abre el email con el mensaje preparado) |
| `tech*.html` | Redirecciones de URLs antiguas a `index.html#skills` |
| `design.html` | Redirección a `index.html#creative` (Diseño y Marketing) |

## Estructura
```
assets/css/styles.css        ← sistema de diseño completo
assets/js/app.js             ← CONFIG, traducciones compartidas (menú, index), proyectos, lógica
assets/js/pages/*.js         ← traducciones EN/PT/FR de cada subpágina
assets/img/profile.jpg       ← foto de perfil
assets/img/projects/         ← portadas y capturas de proyectos (galería del modal)
assets/cv/                   ← CV general y CV de formadora
```

## Editar textos
- **Español**: directamente en el HTML de cada página (el JS lo lee del DOM al cargar).
- **EN / PT / FR**: misma clave que el atributo `data-i18n` / `data-i18n-html` del HTML:
  - menú, pie e index → objeto `I18N` de `assets/js/app.js`
  - cada subpágina → `assets/js/pages/<página>.js`
- Para comprobar que no falta nada, abre la consola del navegador y ejecuta `LP.missingKeys('fr')` (o `'en'`, `'pt'`). Debe devolver `[]`.

## Menú compartido
La barra superior es la misma en las 5 páginas. Si cambias el menú en `index.html`, copia el mismo bloque `<header class="topbar">` en las subpáginas cambiando `href="#…"` por `href="index.html#…"`.

## Proyectos
Array `PROJECTS` en `app.js`: título/descripción por idioma, categoría (`odoo | ai | web`), tags, `repo` (nombre de repo bajo `CONFIG.githubUser` o URL completa) e `images` (las que falten se omiten solas).

## Despliegue en GitHub Pages
1. Copia el contenido de esta carpeta en la raíz del repo `lucpinheiro.github.io`.
2. Commit + push a `main`. Settings → Pages → *Deploy from a branch* → `main` / `root`.
