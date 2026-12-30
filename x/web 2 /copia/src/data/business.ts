export const BUSINESS = {
  name: "Peluquería Adam Cotlliure",
  shortName: "Adam Cotlliure",
  tagline: "Barbería de barrio en s'Escorxador, Palma",
  description:
    "Peluquería y barbería de barrio en la zona de s'Escorxador (Palma de Mallorca). Cortes de caballero, niño, jubilados y afeitado clásico todos los días.",
  address: "C/ de Cotlliure, 14",
  city: "07010 Palma, Illes Balears",
  neighborhood: "s'Escorxador · Camp Redó",
  phoneDisplay: "+34 603 47 15 41",
  phoneHref: "tel:+34603471541",
  whatsappHref: "https://wa.me/34603471541",
  email: "cotlliureadam@gmail.com",
  hours: "Lunes a Domingo · 9:00 – 21:30",
  hoursShort: "L–D 9:00–21:30",
  mapsUrl: "https://maps.app.goo.gl/N2QFPuUPVMcdKHa1A?g_st=ic",
  reviewsUrl:
    "https://www.google.com/maps/place/Peluquer%C3%ADa+Adam+colliure/@39.5889254,2.6452412,17z/data=!4m8!3m7!1s0x129793dd96a276c7:0x5365cba420db6ad9!8m2!3d39.5889213!4d2.6478161!9m1!1b1!16s%2Fg%2F11h08rj7fs",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Carrer+de+Cotlliure+14,+07010+Palma,+Illes+Balears&output=embed",
  instagramHandle: "@ibra___barber",
  instagramUrl: "https://www.instagram.com/ibra___barber/",
  bookingUrl: "https://cotlliure.setmore.com",
  rating: {
    score: "4,8",
    numericScore: 4.8,
    count: 81,
    source: "Google",
  },
  barbers: [
    {
      id: "brahim",
      name: "Brahim",
      role: "Barbero",
      specialty: "Degradados, corte clásico y arreglo de barba",
      bookingUrl: "https://cotlliure.setmore.com",
    },
    {
      id: "youness",
      name: "Youness",
      role: "Barbero",
      specialty: "Cortes de caballero, niño y afeitado tradicional",
      bookingUrl: "https://cotlliure.setmore.com",
    },
    {
      id: "cualquiera",
      name: "Primer barbero disponible",
      role: "Atención más rápida",
      specialty: "Te asignamos el primer sillón libre",
      bookingUrl: "https://cotlliure.setmore.com",
    },
  ],
} as const;

export const SERVICES = [
  {
    name: "Corte caballero",
    price: "12 €",
    note: "Corte a tijera o máquina, degradado y acabado limpio.",
    featured: true,
  },
  {
    name: "Cortar y afeitar",
    price: "18 €",
    note: "Servicio completo de corte de pelo y afeitado o perfilado de barba.",
    featured: true,
  },
  {
    name: "Cortar y lavar",
    price: "14 €",
    note: "Corte personalizado con lavado relajante incluido.",
    featured: false,
  },
  {
    name: "Corte niño (0–7)",
    price: "10 €",
    note: "Paciencia, cuidado y estilo para los más pequeños.",
    featured: false,
  },
  {
    name: "Jubilados",
    price: "10 €",
    note: "Tarifa especial para nuestros mayores de siempre.",
    featured: false,
  },
  {
    name: "Afeitar",
    price: "7 €",
    note: "Afeitado clásico apurado y perfilado de barba.",
    featured: false,
  },
  {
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
    author: "Juan José Hykalik",
    rating: 5,
    date: "Hace 7 meses",
    text: "Excelente trato y especial paciencia con niños",
  },
  {
    author: "Toni superpro999",
    rating: 5,
    date: "Hace un año",
    text: "Muy profesionales y a muy buen precio. Solo 10 euros un corte moderno. Llegamos apunto de cerrar un Domingo y el chico muy amablemente nos atendió. Muy agradecido",
  },
  {
    author: "Pau Font Seguí",
    rating: 5,
    date: "Hace un año",
    text: "Tanto mi hijo y yo estamos muy contentos con el servicio prestado",
  },
  {
    author: "Ignacio Nuñez",
    rating: 4,
    date: "Hace 2 años",
    text: "Barbería de 10. Ibra espectacular. Mejor marroquí de la isla. No pongo 5 estrellas porque años atrás el coste era de 8€. 100% recomendado.",
  },
  {
    author: "Gildevaldo Souza da Costa",
    rating: 5,
    date: "Hace 3 años",
    text: "Super recomendo , serviço prestados por profissional , trabalho com confiança no que fazer .",
    translation: "Súper recomendado, servicio prestado por un profesional, trabaja con confianza en lo que hace.",
  },
  {
    author: "Adrià",
    rating: 4,
    date: "Hace 4 años",
    text: "Precio/calidad Excelente",
  },
];

export const FAQS = [
  {
    q: "¿Necesito pedir cita previa para cortarme el pelo?",
    a: "No es obligatorio: atendemos por orden de llegada todos los días, pero si prefieres asegurar tu hora puedes hacerlo fácilmente desde nuestra plataforma de reservas online.",
  },
  {
    q: "¿Cómo funciona la reserva online?",
    a: "Pulsa en «Reserva tu cita», elige con qué barbero prefieres atenderte (Brahim o Youness) y confirma el día y la hora que mejor te vengan.",
  },
  {
    q: "¿Qué días y horarios tenéis abiertos?",
    a: "Abrimos de lunes a domingo de 9:00 a 21:30 de forma ininterrumpida, incluidos festivos habituales del barrio.",
  },
  {
    q: "¿Hacéis cortes para niños y tarifas para jubilados?",
    a: "Sí, contamos con tarifa especial para niños de 0 a 7 años (10 €) y para jubilados (10 €).",
  },
  {
    q: "¿Qué métodos de pago aceptáis?",
    a: "Aceptamos pagos en efectivo y con tarjeta directamente en el local. Al reservar online no se realiza ningún cobro por adelantado.",
  },
  {
    q: "¿Qué hago si he cogido una cita y no puedo acudir?",
    a: "Si no puedes venir, por favor cancela o cambia tu cita con antelación desde el mismo enlace donde hiciste la reserva, desde nuestra aplicación de reservas o avisándonos por teléfono o WhatsApp al +34 603 47 15 41.",
  },
] as const;
