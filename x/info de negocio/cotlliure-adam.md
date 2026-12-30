# Peluquería Adam Cotlliure — Información del Negocio

> Solo datos reales confirmados. Si un dato no se sabe, se deja `—`.

## 1. Datos Generales
- **Nombre comercial:** Peluquería Adam Cotlliure (CA / Barbería Cotlliure Adam)
- **Equipo (hermanos):** Brahim y Youness
- **Sector:** Peluquería masculina y barbería
- **Eslogan / Claim:** —
- **Descripción breve:** Peluquería y barbería de barrio en la zona de s'Escorxador (Palma de Mallorca). Cortes de caballero, niño, jubilados y afeitado clásico todos los días.
- **Otros locales del mismo dueño (referencia):** Peluquería Camp Redó (`9:00 – 21:00`), Peluquería Said

## 2. Ubicación y Contacto
- **Dirección:** C/ de Cotlliure, 14
- **Ciudad / Código Postal:** 07010 Palma, Illes Balears (zona s'Escorxador)
- **Teléfono / WhatsApp:** `+34 603 47 15 41`
- **Email:** `cotlliureadam@gmail.com`
- **Google Maps URL:** https://maps.app.goo.gl/N2QFPuUPVMcdKHa1A?g_st=ic

## 3. Horarios
- **Lunes a Domingo:** `9:00 – 21:30` (abierto todos los días)

## 4. Servicios y Precios
| Servicio | Duración | Precio | Descripción |
| :--- | :--- | :--- | :--- |
| Corte caballero | — | 12 € | — |
| Corte niño (0–7) | — | 10 € | — |
| Jubilados | — | 10 € | — |
| Afeitar | — | 7 € | — |
| Cortar y afeitar | — | 18 € | — |
| Cortar y lavar | — | 14 € | — |
| Lavar | — | 3 € | — |

## 5. Redes Sociales y Reservas
- **Enlace de reservas (uso interno para botones `href`):** https://cotlliure.setmore.com
- **Instagram:** `@ibra___barber` (https://www.instagram.com/ibra___barber/)
- **TikTok:** —
- **Facebook:** —

> **REGLA ESTRICTA DE COPY (RESERVAS):**
> - **PROHIBIDO mencionar "Setmore"** en ningún texto visible de la web (ni en botones, ni en preguntas frecuentes, ni en avisos legales, ni en el footer).
> - Cuando haya que referirse al sistema de citas (por ejemplo en FAQs o textos legales), escribir siempre **"nuestra plataforma de reservas"** (evitar también la palabra "software").
>
> **REGLA ESTRICTA DE UX MÓVIL (MENÚ, SECCIONES Y NAVEGACIÓN CON MEMORIA):**
> - Cuando el menú móvil esté abierto, **el fondo DEBE quedar 100% bloqueado** (scroll lock real compatible con iOS Safari: `position: fixed` + guardado/restauración de `scrollY`, sin que se pueda hacer scroll ni navegar por detrás) y cubrir el 100% de la pantalla física (`fixed inset-0`) sin cortes.
> - **Separación estricta de secciones y subsecciones en móvil (iOS Safari):** Las **6 Secciones Principales** (`Inicio`, `El Estudio`, `Nuestro Trabajo`, `Reseñas de Google`, `Contacto`, `Visítanos`) ocupan su propia pantalla completa con `min-h-[100lvh]` y respiración generosa (`py-28 sm:py-36`), mientras que las **4 Subsecciones** (`Conoce nuestro equipo` en `#0E1814`, `Nuestra lista de precios` en `#0F1713`, `¿Reservamos tu cita?` en crema `#E8DCC4` y `Preguntas Frecuentes` en `#0C1612`) viven fuera del contenedor `100lvh` como bandas independientes con contraste propio y bordes `#E8DCC4/14`. Entre secciones oscuras consecutivas se usa `SectionDivider.astro`.
> - **Botones «Volver atrás» con memoria real multi-paso sin saltos:** Todas las páginas secundarias (`/reservar`, `/reservar/confirmar`, `/precios`, `/trabajos`, `/equipo`, `/privacidad`, `/terminos`, `/cookies`) incluyen `<BackButton />` antes del footer conectado a la pila de historial en `sessionStorage` (`ca_nav_stack_v1` en `BaseLayout.astro`). Restaura la página anterior y su coordenada exacta `scrollY` **de forma síncrona antes del primer pintado** (sin `scroll-behavior: smooth` global en `html` y usando `overflow-x: clip`), funcionando en cadenas multi-página, navegación privada de iOS Safari (aunque `document.referrer` venga vacío) y gesto swipe-back. Los enlaces internos nunca usan `target="_blank"`.
> - **PROHIBIDO previsualizar iconos, logos, mockups o imágenes decorativas:** Al mantener pulsado en móvil (iOS Safari / Android) sobre iconos, logos, mockups (como el portapapeles de `/precios`), fotos del Hero o fondos decorativos, **no debe abrirse ninguna previsualización ni menú contextual** (`-webkit-touch-callout: none`, `user-select: none`, `-webkit-user-drag: none` y `pointer-events: none` en elementos puramente visuales). Únicamente las fotos de **galerías seleccionadas** podrán abrirse o previsualizarse si tienen esa función explícita.
> - **PROHIBIDO el zoom por doble toque (double-tap zoom):** Ningún botón, enlace o zona de la web debe hacer zoom al pulsar dos veces rápido (`touch-action: manipulation` global para eliminar el retraso de 300ms y bloquear el doble-tap zoom), manteniendo únicamente permitido el gesto explícito de **pellizco con dos dedos (pinch-to-zoom)** para quien quiera ampliar contenido como la lista de precios.

## 6. Identidad Visual (Activos en subcarpetas)
- **Logo (`x/info de negocio/logo/`):**
  - Header: `Logo_CA_Header_Claro.svg`, `Logo_CA_Header_Oscuro.svg`
  - Footer: `Logo_CA_Footer_Claro.svg`, `Logo_CA_Footer_Oscuro.svg`
  - Símbolo: `Logo_CA_Simbolo_Claro.svg`, `Logo_CA_Simbolo_Oscuro.svg`
- **Favicons & PWA (`x/info de negocio/favicons/`):** `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `manifest.webmanifest`
- **Share Icons (`x/info de negocio/shareicons/`):** `og-shareicon.png`
- **Paleta de colores y tipografía (`x/info de negocio/paleta/`):** `tokens.css` y `tailwind.theme.css`
  - **Brand Primary (Verde bosque):** `#14362B` (hover `#0F241D`)
  - **Brand Secondary (Terracota):** `#DF6B3B` (deep `#B84A20`, bg `#C85528`)
  - **Brand Accent (Crema/Arena):** `#E8DCC4`
  - **Fondo / Superficie:** `#FAF8F5` / `#F4EFE6` (borde `#DFD8CC`)
  - **Texto:** `#121413` / `#4E5350` (oscuro `#121413` con texto `#FFFFFF`)
  - **Tipografías del logo SVG (mantener fija en Header/Footer):** `Playfair Display` (wordmark `COTLLIURE ADAM`)
  - **Sistema tipográfico definitivo de la web (Astro + Tailwind v4):**
    - **Fuentes (`<head>`):**
      - Fontshare: `https://api.fontshare.com/v2/css?f[]=general-sans@500,600&f[]=satoshi@400,500,700&f[]=boska@500i&display=swap`
      - Google Fonts: `https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap`
    - **Tokens `@theme`:**
      - `--font-display`: `"Syne", sans-serif` (Principal — `H1` y `H2`)
      - `--font-subtitle`: `"General Sans", sans-serif` (Secundaria — `H3` y Eyebrows)
      - `--font-sans`: `"Satoshi", sans-serif` (Terciaria — `body` y párrafos)
      - `--font-serif`: `"Boska", serif` (Citas destacadas en itálica `500i`)
    - **Escala tipográfica estricta (`H1 > H2 > H3 > Cita > Cuerpo > Eyebrow`):**
      - `h1` (Hero): `Syne`, `clamp(2.5rem, 5.5vw, 4.5rem)` (~40px → 72px), `line-height: 1.02`, `font-weight: 800`, `letter-spacing: -0.02em`
      - `h2` (Secciones): `Syne`, `clamp(1.875rem, 3.5vw, 3rem)` (~30px → 48px), `line-height: 1.08`, `font-weight: 700`, `letter-spacing: -0.02em`
      - `h3` (Tarjetas/bloques): `General Sans`, `clamp(1.25rem, 2vw, 1.5rem)` (~20px → 24px), `line-height: 1.25`, `font-weight: 600`
      - Citas destacadas: `Boska Italic`, `clamp(1.125rem, 1.6vw, 1.375rem)` (~18px → 22px), `font-weight: 500`
      - `body` / `p`: `Satoshi`, `clamp(0.95rem, 1vw, 1.0625rem)` (~15px → 17px), `line-height: 1.65`, `font-weight: 400`
      - Eyebrows / etiquetas de sección: `General Sans`, `0.75rem` (12px), `font-weight: 600`, `uppercase`, `letter-spacing: 0.22em`
  - **Sistema de Botones Oficial (`x/v1/src/styles/global.css`):**
    - **Botón Principal (`.btn-primary` / `.btn-primary-sm`):** píldora (`rounded-full`) con **fondo blanco (`#FFFFFF`), borde blanco (`#FFFFFF`) y texto en naranja terracota del logo (`#DF6B3B`)**, tipografía `General Sans` mayúsculas. Hover `#FAF8F5` con texto `#C85528`.
    - **Botón Secundario (`.btn-secondary`):** píldora (`rounded-full`) con **fondo transparente, borde en naranja terracota del logo (`#DF6B3B`) y texto blanco (`#FAF8F5`)**, tipografía `General Sans` mayúsculas. Hover `rgba(223, 107, 59, 0.15)`.
    - **Botón Volver atrás (`BackButton.astro`):** componente oficial estilo 21st.dev en píldora oscura verde bosque (`#101D17`) con borde crema (`#E8DCC4/25`), texto `General Sans` (`#FAF8F5`) y franja izquierda expansible en terracota del logo (`#DF6B3B`) con icono `ArrowLeft` blanco que se expande de `w-1/4` a `w-full` en hover/active; incluye memoria real de navegación (`window.history.back()` + `fallbackHref`).
    - **Botón Descarga App (`AppDownloadButton.astro`) y página `/app` (`app.astro`):** píldora minimalista en `#0F1A15/92` con borde terracota `#DF6B3B/65`, texto en crema `#E8DCC4` (`Descarga nuestra app →`), colocada únicamente en `/precios`, `/reservar` y la subsección `¿Reservamos tu cita?`, además del enlace destacado `CADAM App` en el `Footer`. La página `/app` incluye guía Safari/Google en 3 pasos, cinta marquesina roja (`#C1091E`), bloque CTA unificado y carrusel de 6 mockups (provisionales hasta recibir `.webp` definitivos).
    - **Regla de asignación:** cuando Musa indique que un botón debe ser «principal» o «secundario», aplicar directamente `.btn-primary` (o `.btn-primary-sm` en formato compacto) o `.btn-secondary`.
