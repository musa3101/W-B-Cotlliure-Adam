# Roadmap — Web Peluquería Adam Cotlliure (`W-B-ca`)

## Fase 1 — Base y Estructura (Completada)
- [x] Setup de Musa 2.0 en rama `dev`.
- [x] Ficha de negocio (`x/info de negocio/cotlliure-adam.md`) y activos de marca organizados.
- [x] Proyecto Astro 5 + Tailwind CSS v4 + GSAP en `x/v1/`.
- [x] Portada modularizada en `x/v1/src/sections/`.

## Fase 2 — Diseño, CADAM App, Lighthouse 100 y Multiidioma (Completada)
- [x] **Header & Footer:** Isotipo CA + `COTLLIURE ADAM`, header `#050C09/95`, selector **`ES · EN · AR`** en móvil y escritorio, footer negro `#0A0A0A` con `Cadam App` y páginas legales españolas.
- [x] **Sección 1 (`01-Inicio.astro`) + Cinta Roja (`RedRibbon.astro`):** Hero `100lvh` optimizado (`LCP 0.9s`) + cinta roja dinámica (`EST. 2017 · 3 LOCALES EN MALLORCA`).
- [x] **Sección 2 (`02-ElEstudio.astro`) + Subsección Equipo + `/equipo`:** Foto local de El Estudio, banda `Conoce nuestro equipo` y `/equipo` con nueva foto de **Youness** + coreografía GSAP *(pendiente foto real de Brahim)*.
- [x] **Sección 3 (`03-NuestroTrabajo.astro`) + `/trabajos` + Subsección Tarifas + `/precios`:** Marquee con miniaturas `thumbs/`, `/trabajos` (18 fotos HD + Lightbox) y `/precios` con portapapeles de cuero `clipboard.webp`.
- [x] **Secciones 4 (`03b-Resenas.astro`), 5 (`04-ReservaTuCita.astro` + `/reservar` + `/reservar/confirmar`) y 6 (`05-Visitanos.astro` + `06-PreguntasFrecuentes.astro`):** Completadas y optimizadas.
- [x] **CADAM App (`/app`) + Botón minimalista (`AppDownloadButton.astro`):** Mockups reales transparentes `.webp` (`app-dock.webp` con **GSAP ScrollTrigger** + carrusel sándwich `1 → 6`).
- [x] **4 Loadings Full Responsive + Auditoría Lighthouse 100/100:** `oncePerSession`, `_headers`, `robots.txt` y `prefetch`.
- [x] **Multiidioma Completo (`ES · EN · AR` + RTL):** `267` claves sincronizadas en las 10 páginas, 4 loadings y 3 páginas legales, fuentes árabes `Cairo`/`Tajawal` y auditoría QA/RTL aprobada.

## Fase 3 — Activos Finales y Migración a `web/` (Siguiente)
- [ ] Añadir retrato recortado real (`.webp`) de **Brahim** en **`/equipo`** (sustituyendo `brahim-placeholder.webp`).
- [ ] Confirmar **nombre completo y NIF real** del titular autónomo en `src/i18n/{es,en,ar}.ts` (año `2017` ya confirmado).
- [ ] Trasladar versión definitiva de `x/v1/` a `web/`, inicializar commits en Git, conectar GitHub y producción definitiva en Cloudflare (solo con OK expreso).
