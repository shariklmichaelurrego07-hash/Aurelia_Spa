import {
  Facebook,
  Flame,
  Flower2,
  Instagram,
  Waves,
  Youtube,
} from "lucide-react"

export const navLinks = [
  { label: "Experiencias", href: "#experiencias" },
  { label: "Rituales", href: "#rituales" },
  { label: "Precios", href: "#precios" },
]

export const features = [
  {
    icon: Flower2,
    title: "Aromaterapia botánica",
    description:
      "Aceites esenciales de origen vegetal seleccionados según tu estado de ánimo. Un aroma propio, una respiración más profunda.",
    meta: "45 min",
  },
  {
    icon: Flame,
    title: "Piedras calientes",
    description:
      "Basalto tibio y presión experta para liberar tensión muscular. Nuestra firma de casa, inspirada en la imagen de portada.",
    meta: "90 min",
  },
  {
    icon: Waves,
    title: "Hidroterapia sensorial",
    description:
      "Contraste de aguas, vapor suave y silencio guiado para despertar la circulación y devolverte al presente.",
    meta: "60 min",
  },
]

export const legalLinks = [
  { label: "Aviso de privacidad", href: "#legal" },
  { label: "Términos de servicio", href: "#legal" },
  { label: "Política de cancelación", href: "#legal" },
  { label: "Cookies", href: "#legal" },
]

export const socialLinks = [
  {
    label: "Instagram de Aurelia Spa",
    href: "https://www.instagram.com/",
    icon: Instagram,
  },
  {
    label: "Facebook de Aurelia Spa",
    href: "https://www.facebook.com/",
    icon: Facebook,
  },
  {
    label: "YouTube de Aurelia Spa",
    href: "https://www.youtube.com/",
    icon: Youtube,
  },
]

export const pricing = [
  {
    name: "Sesión única",
    price: "$65",
    detail: "90 min · valoración incluida",
  },
  {
    name: "Membresía Serena",
    price: "$180",
    detail: "4 sesiones · prioridad de agenda",
  },
]
