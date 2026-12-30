export const BUSINESS = {
  name: "Peluquería Barbería Camp Redó",
  shortName: "Camp Redó",
  tagline: "Barbería de barrio en Camp Redó, Palma",
  description:
    "Peluquería y barbería de barrio en Camp Redó (Palma de Mallorca). Cortes de caballero, niño, jubilados y afeitado clásico de lunes a sábado.",
  address: "C/ de Cotlliure, 31",
  city: "07010 Palma, Illes Balears",
  neighborhood: "Camp Redó",
  phoneDisplay: "+34 642 57 43 92",
  phoneHref: "tel:+34642574392",
  bookingUrl: "https://cotlliureadamcampredo.setmore.com",
  email: "adamcotlliure2@gmail.com",
  hours: "Lunes a Sábado · 9:00 – 21:00",
  hoursShort: "L–S 9:00–21:00",
  mapsUrl: "https://maps.app.goo.gl/hdMVgPST5o5ffyAG8",
  reviewsUrl: "https://www.google.com/maps?cid=11054275858529681982",
  writeReviewUrl: "https://www.google.com/maps?cid=11054275858529681982",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=39.591518,2.6466496&z=17&output=embed",
  instagramHandle: "@ibra___barber",
  instagramUrl: "https://www.instagram.com/ibra___barber/",
  rating: {
    score: "4,8",
    numericScore: 4.8,
    count: 12,
    source: "Google",
  },
} as const;

export const SERVICES = [
  {
    id: "corte-caballero",
    name: "Corte caballero",
    price: "12 €",
    note: "Corte a tijera o máquina, degradado y acabado limpio.",
    featured: true,
  },
  {
    id: "cortar-y-afeitar",
    name: "Cortar y afeitar",
    price: "18 €",
    note: "Servicio completo de corte de pelo y afeitado o perfilado de barba.",
    featured: true,
  },
  {
    id: "cortar-y-lavar",
    name: "Cortar y lavar",
    price: "14 €",
    note: "Corte personalizado con lavado relajante incluido.",
    featured: false,
  },
  {
    id: "corte-nino",
    name: "Corte niño (0–7)",
    price: "10 €",
    note: "Paciencia, cuidado y estilo para los más pequeños.",
    featured: false,
  },
  {
    id: "jubilados",
    name: "Jubilados",
    price: "10 €",
    note: "Tarifa especial para nuestros mayores de siempre.",
    featured: false,
  },
  {
    id: "afeitar",
    name: "Afeitar",
    price: "7 €",
    note: "Afeitado clásico apurado y perfilado de barba.",
    featured: false,
  },
  {
    id: "lavar",
    name: "Lavar",
    price: "3 €",
    note: "Lavado rápido y refrescante.",
    featured: false,
  },
] as const;

export interface ReviewItem {
  author: string;
  rating: number;
  date: string;
  text: string;
  translation?: string;
}

export const REVIEWS: readonly ReviewItem[] = [
  {
    author: "Isaac",
    rating: 5,
    date: "Hace 2 meses",
    text: "Muy buen sitio, el lugar es precioso, el trato al cliente es espectacular y el corte de pelo 10/10. E Ishak, te has lucido",
  },
  {
    author: "Andrés AR3",
    rating: 5,
    date: "Hace 4 meses",
    text: "Excelente servicio, recomendados 100%",
  },
  {
    author: "Marc Bestard",
    rating: 5,
    date: "Hace 2 años",
    text: "La mejor peluquería del barrio no hay mejor peluquero que el educado i muy buena i todo limpio le doy un 10",
  },
  {
    author: "Audric Pons",
    rating: 5,
    date: "Hace 3 años",
    text: "Hacía tiempo que no encontraba un barbero que me dejara perfecto. Rápido, amable y super económico. 100% recomendable.",
  },
  {
    author: "Óscar Jiménez Roig",
    rating: 5,
    date: "Hace 2 años",
    text: "Peluquero espectacular , hace un trabajo de 10 y majisimo con los clientes",
  },
  {
    author: "PINTO fn",
    rating: 5,
    date: "Hace 2 años",
    text: "El mejor peluquero de toda la zona, recomendable 100%",
  },
  {
    author: "Sergio Lencina",
    rating: 5,
    date: "Hace 3 años",
    text: "Muy buena atención, muy profesional, y agradable conversación, recomendable 100%!!!",
  },
  {
    author: "Lorenzo Soria",
    rating: 5,
    date: "Hace 2 años",
    text: "Simplemente barbería y peluquero genial",
  },
  {
    author: "Santiago Alcázar Navarro",
    rating: 4,
    date: "Hace 3 años",
    text: "Rapidez y buena conversación.",
  },
];

export const FAQS = [
  {
    q: "¿Necesito pedir cita previa para cortarme el pelo?",
    a: "No es obligatorio: atendemos por orden de llegada de lunes a sábado, pero si prefieres asegurar tu hora puedes reservar cita online en segundos.",
  },
  {
    q: "¿Cómo puedo reservar mi cita?",
    a: "Pulsa en «Reservar cita», elige el servicio que necesitas y selecciona el día y la hora que mejor te vengan en el calendario online. También puedes llamarnos al +34 642 57 43 92.",
  },
  {
    q: "¿Qué días y horarios tenéis abiertos?",
    a: "Abrimos de lunes a sábado de 9:00 a 21:00 de forma ininterrumpida (domingos cerrado).",
  },
  {
    q: "¿Hacéis cortes para niños y tarifas para jubilados?",
    a: "Sí, contamos con tarifa especial para niños de 0 a 7 años (10 €) y para jubilados (10 €).",
  },
  {
    q: "¿Qué métodos de pago aceptáis?",
    a: "Aceptamos pagos en efectivo y con tarjeta directamente en el local. Al reservar tu cita online no se realiza ningún cobro por adelantado.",
  },
  {
    q: "¿Qué hago si he pedido cita y no puedo acudir?",
    a: "Si no puedes venir, puedes cancelar o cambiar tu cita desde el enlace de confirmación o avisándonos con antelación al +34 642 57 43 92 para poder liberar el hueco.",
  },
] as const;
