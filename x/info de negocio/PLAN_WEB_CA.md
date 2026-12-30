# Plan de Arquitectura y Diseño — Web Peluquería Adam Cotlliure (CA)

## 1. Stack y Principios Técnicos
- **Framework:** Astro + Tailwind CSS v4 (usando `x/info de negocio/paleta/tailwind.theme.css` y `tokens.css`).
- **Enfoque:** Full responsive con prioridad **mobile-first** (carga ultrarrápida en móvil, CTAs accesibles con el pulgar, navegación limpia).
- **Zona de desarrollo:** `x/v1/` (nunca `web/` hasta aprobación final).
- **Identidad visual:**
  - Colores: Verde bosque `#14362B`, Terracota `#DF6B3B`, Crema `#FAF8F5` / `#F4EFE6` / `#E8DCC4`, Tinta `#121413`.
  - Tipografías: `Playfair Display` (títulos), `Inter` (cuerpo), `JetBrains Mono` (precios, horarios, detalles).
  - Logos y favicons: desde `x/info de negocio/logo/`, `favicons/` y `shareicons/`.
- **Regla estricta de copy (Reservas):**
  - **PROHIBIDO mencionar "Setmore"** en ningún texto visible, FAQ, legal o footer.
  - Usar siempre **"reserva online"** o **"nuestra plataforma de reservas"** (sin la palabra "software").
  - Solo se utiliza `https://cotlliure.setmore.com` en el enlace de destino (`href`).

---

## 2. Arquitectura de Páginas (Multi-página limpia, sin scroll infinito)

Para que la portada sea ágil, directa y no se haga larga, la web tendrá **1 página principal (Home)** con **5 secciones principales + subsecciones compactas**, y **páginas dedicadas** que comparten el mismo **Header** y **Footer**:

### Componentes globales
- **Header (sticky, limpio):**
  - Logo `Logo_CA_Header_Claro.svg` / `Oscuro.svg`.
  - Enlaces de navegación: `Inicio`, `El Estudio`, `Nuestro Trabajo`, `Reserva tu Cita`, `Visítanos`.
  - CTA destacado: **Reservar cita** (lleva a `/reservar`).
  - Menú hamburguesa optimizado para móvil.
- **Footer:**
  - Logo `Logo_CA_Footer_Claro.svg` / `Oscuro.svg`.
  - Dirección (`C/ de Cotlliure, 14, 07010 Palma`), teléfono (`+34 603 47 15 41`), horario (`L–D 9:00 – 21:30`), Instagram (`@ibra___barber`).
  - Enlaces rápidos (Precios, Reservar, Aviso Legal / Privacidad).

---

### Página Principal (`/`) — 5 Secciones + Subsecciones

1. **Inicio (Hero)**
   - Titular potente en `Playfair Display` + subtítulo breve (barbería de barrio en s'Escorxador, Palma, abiertos todos los días).
   - 2 CTAs principales: **Reserva tu cita** (primario) y **Ver precios** (secundario).
   - Dato rápido visible en móvil: Horario `L–D 9:00–21:30` y valoración de Google (`4.8 ★`).

2. **El Estudio** *(antes "Sobre nosotros")*
   - Historia breve, ambiente y filosofía de la barbería (rapidez, precisión, trato cercano de barrio, cortes para caballero, niño y jubilados + afeitado clásico).

3. **Nuestro Trabajo**
   - Galería visual de cortes y acabados (optimizada para móvil, carga lazy).
   - **Subsección compacta: Precios** *(bloque corto: título + texto breve + botón)*
     - Botón **"Ver lista de precios"** → abre la página dedicada **`/precios`** (en nueva pestaña o vista dedicada con mismo Header y Footer).

4. **Reserva tu Cita** *(antes "Contacto")*
   - Bloque en 2 columnas (apilado en móvil):
     - **Izquierda (Información del local):** Teléfono / WhatsApp (`+34 603 47 15 41`), email (`cotlliureadam@gmail.com`), horario (`Lunes a Domingo 9:00 – 21:30`) y dirección.
     - **Derecha (Acceso a reserva):** Bloque compacto con texto breve + botón **"Reserva tu cita"** → abre la página dedicada **`/reservar`**.

5. **Visítanos** *(antes "Dónde estamos")*
   - Mapa interactivo embebido de Google Maps (`C/ de Cotlliure, 14, 07010 Palma`) + botón directo **"Cómo llegar"** (`https://maps.app.goo.gl/N2QFPuUPVMcdKHa1A?g_st=ic`).
   - **Subsección: Qué opinan nuestros clientes**
     - Resumen de puntuación en Google (ej. `4.8 ★` + número total real de reseñas) y tarjetas con **reseñas escritas reales** de Google (no solo estrellas).
     - *(Pendiente antes de maquetar: recopilar las reseñas escritas exactas de Google Maps para no inventar ninguna).*
   - **Subsección: Resolvemos tus dudas (FAQ)**
     - Acordeón limpio con preguntas frecuentes clave (reservas a través de *nuestra plataforma de reservas*, atención sin cita previa, horarios, métodos de pago, cortes infantiles/jubilados).

---

### Páginas Dedicadas (mismo Header y Footer)

1. **`/precios` — Lista de Precios (HTML)**
   - Tabla/tarjetas limpias en HTML con los 7 servicios confirmados:
     - Corte caballero — `12 €`
     - Corte niño (0–7) — `10 €`
     - Jubilados — `10 €`
     - Afeitar — `7 €`
     - Cortar y afeitar — `18 €`
     - Cortar y lavar — `14 €`
     - Lavar — `3 €`
   - CTA al final para ir a **Reserva tu cita** (`/reservar`).

2. **`/reservar` — Flujo de Reserva Online (2 pasos)**
   - **Paso 1:** Seleccionar modalidad → **Reserva online** (única opción disponible, diseño claro y guiado).
   - **Paso 2:** Seleccionar **con qué peluquero** quieres reservar:
     - **Ibrahim**
     - **Mohammed**
     - **Cualquiera / Primer disponible**
   - Al confirmar → redirige a **nuestra plataforma de reservas** (`https://cotlliure.setmore.com`, cuenta única compartida por ambos hermanos).

---

## 3. Plan de Ejecución para `x/v1/` (Listo para arrancar)
1. **Inicializar proyecto Astro + Tailwind CSS v4** en `x/v1/` e inyectar `tailwind.theme.css` + `tokens.css` (paleta verde bosque `#14362B`, terracota `#DF6B3B`, crema `#FAF8F5`/`#E8DCC4`, tinta `#121413` y fuentes `Playfair Display`, `Inter`, `JetBrains Mono` cargadas correctamente).
2. **Integrar activos reales** de `x/info de negocio/`: logos SVG (claro/oscuro según contraste de fondo), favicons, `manifest.webmanifest` y `og-shareicon.png`.
3. **Construir Layout global (`BaseLayout.astro`)**: SEO local, meta OG, Header sticky responsive (mobile-first) y Footer completo.
4. **Construir Portada (`/`)** con las 5 secciones principales (`Inicio`, `El Estudio`, `Nuestro Trabajo` + subsección `Precios`, `Reserva tu Cita`, `Visítanos` + `Qué opinan nuestros clientes` + `Resolvemos tus dudas`), usando imágenes base temporales limpias hasta recibir las fotos definitivas esta tarde-noche.
5. **Construir páginas dedicadas**:
   - `/precios`: Lista de precios en HTML limpio con los 7 servicios confirmados + CTA a reservar.
   - `/reservar`: Flujo interactivo en 2 pasos (Reserva online → Ibrahim / Mohammed / Cualquiera → enlace de reserva).
6. **Verificación visual y responsive** (móvil primero + escritorio) y ajustes finos de tipografía, jerarquía H1/H2 y contraste con los logos.
