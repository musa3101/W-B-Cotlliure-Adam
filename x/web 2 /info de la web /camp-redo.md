# Ficha de Negocio — Web 2: Peluquería Barbería Camp Redó

## Identidad del Local
- **Nombre comercial:** Peluquería Barbería Camp Redó
- **Propietario:** Brahim (autónomo — mismo dueño que Peluquería Adam Cotlliure)
- **Ubicación:** C/ de Cotlliure, 31, 07010 Palma, Illes Balears (Barrio de Camp Redó)
- **Coordenadas:** `39.591518, 2.6466496`
- **Google Maps (corto):** https://maps.app.goo.gl/hdMVgPST5o5ffyAG8
- **Google Maps (CID directo):** https://www.google.com/maps?cid=11054275858529681982
- **Teléfono / WhatsApp:** `+34 642 57 43 92`
- **Horario:** Lunes a Sábado · `9:00 – 21:00` (Domingos cerrado)
- **Valoración Google:** `4,8` ★ (`12` reseñas)
- **Email:** `cotlliureadam@gmail.com` *(mismo que Cotlliure 1)*
- **Instagram:** `@ibra___barber` — https://www.instagram.com/ibra___barber/ *(mismo que Cotlliure 1)*

## Precios y Servicios (`/precios`)
Misma lista y tarifas que Cotlliure 1:
- **Corte caballero:** 12 €
- **Cortar y afeitar:** 18 €
- **Cortar y lavar:** 14 €
- **Corte niño (0–7):** 10 €
- **Jubilados:** 10 €
- **Afeitar:** 7 €
- **Lavar:** 3 €

## Reservas (WhatsApp y Teléfono — Sin Setmore ni Selector de Barbero)
- **Canal:** Vía **WhatsApp** (`https://wa.me/34642574392?text=...`) y **teléfono** (`tel:+34642574392`).
- **Flujo en `/reservar`:**
  - **NO** hay selección de barbero.
  - El cliente **elige el servicio** de la lista.
  - Al pulsar continuar, se abre WhatsApp con un **mensaje minimalista y bien redactado** indicando el servicio elegido.
- **Importante:** No mencionar **Setmore** en ningún texto, FAQ ni enlace.

## Reseñas Reales de Google (Extraídas de capturas)
1. **Isaac** · 5★ · Hace 2 meses: *"Muy buen sitio, el lugar es precioso, el trato al cliente es espectacular y el corte de pelo 10/10. E Ishak, te has lucido"*
2. **Andrés AR3** · 5★ · Hace 4 meses: *"Excelente servicio, recomendados 100%"*
3. **Marc Bestard** · 5★ · Hace 2 años: *"La mejor peluquería del barrio no hay mejor peluquero que el educado i muy buena i todo limpio le doy un 10"*
4. **Audric Pons** · 5★ · Hace 3 años: *"Hacía tiempo que no encontraba un barbero que me dejara perfecto. Rápido, amable y super económico. 100% recomendable."*
5. **Óscar Jiménez Roig** · 5★ · Hace 2 años: *"Peluquero espectacular , hace un trabajo de 10 y majisimo con los clientes"*
6. **PINTO fn** · 5★ · Hace 2 años: *"El mejor peluquero de toda la zona, recomendable 100%"*
7. **Sergio Lencina** · 5★ · Hace 3 años: *"Muy buena atención, muy profesional, y agradable conversación, recomendable 100%!!!"*
8. **Lorenzo Soria** · 5★ · Hace 2 años: *"Simplemente barbería y peluquero genial"*
9. **Santiago Alcázar Navarro** · 4★ · Hace 3 años: *"Rapidez y buena conversación."*

## Secciones y Funcionalidades
1. **Inicio (Hero)** + subsección compacta **Sobre nosotros** *(sin bloque de equipo ni `/equipo`)*.
2. **Nuestro trabajo** + subsección **Lista de precios** *(abre `/precios`)*.
3. **Contacto** + subsección **Reserva tu cita** *(abre `/reservar` con selector de servicio → WhatsApp / teléfono)*.
4. **Qué dicen nuestros clientes** (reseñas reales de Google + botón directo para **dejar una reseña en Google**).
5. **Dónde estamos** (mapa de Google Maps de C/ de Cotlliure, 31 + *"Cómo llegar"*).
6. **Descarga nuestra app (`/app`)**: sección/página de instalación PWA en el móvil (igual que en Web 1, sin mencionar Setmore).
7. **Preguntas frecuentes** (acordeón adaptado a reserva por WhatsApp/teléfono) + **Footer** con enlaces legales (`/privacidad`, `/terminos`, `/cookies`).

## Pendiente de Confirmar
- [ ] Confirmar si abre **Lunes a Domingo** o **Lunes a Sábado** (`9:00 – 21:00`).
- [ ] Confirmar **nota media** y **número total de reseñas** en la ficha de Google Maps (para el contador de la sección de opiniones).
- [ ] Confirmar NIF/CIF y nombre completo del titular autónomo para las 3 páginas legales (`/privacidad`, `/terminos`, `/cookies`).
- [ ] Sustituir fotos del Hero, `Nuestro trabajo` y mockups de `/app` si se desean propios de Camp Redó.
