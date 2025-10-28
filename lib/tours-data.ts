export interface Tour {
  id: number
  slug: string
  name: string
  shortDescription: string
  fullDescription: string
  price: number
  duration: string
  minPax: number
  difficulty: "Fácil" | "Moderado" | "Difícil"
  includes: string[]
  notIncludes: string[]
  itinerary: {
    day: number
    title: string
    description: string
  }[]
  image: string
  gallery: string[]
  highlights: string[]
  whatToBring: string[]
  safetyInfo: string[]
  faqs: { question: string; answer: string }[]
  testimonials: { name: string; rating: number; comment: string; date: string }[]
  bestTimeToVisit: string
  physicalRequirements: string
}

export const tours: Tour[] = [
{
  id: 1,
  slug: "maizal-encantado",
  name: "Tour Maizal Encantado",
  shortDescription: "Vive una experiencia inolvidable de 4 días en la Amazonía con la comunidad Shuar",
  fullDescription:
    "Sumérgete en la auténtica experiencia de la selva amazónica y la cultura Shuar con nuestro Tour Maizal Encantado. Un recorrido de 4 días y 3 noches que te llevará desde Macas hasta remotos rincones de la selva, incluyendo aguas termales, cascadas espectaculares, la Laguna de Ayauch y convivencia directa con familias Shuar. Ideal para viajeros que buscan conexión, aventura y autenticidad.",
  price: 300,
  duration: "4 días / 3 noches",
  minPax: 3,
  difficulty: "Moderado",
  includes: [
    "3 noches de alojamiento en cabañas comunitarias",
    "Alimentación completa (desayuno, almuerzo, cena)",
    "Agua embotellada",
    "Botas de caucho y linterna",
    "Guía local Shuar",
    "Transporte privado (Macas ↔ Puerto Morona)",
    "Traslado en canoa fluvial",
    "Itinerario completo según descrito",
    "Seguro de viaje"
  ],
  notIncludes: [
    "Bebidas alcohólicas",
    "Propinas para guías o anfitriones",
    "Gastos personales",
    "Medicamentos personales"
  ],
  itinerary: [
    {
      day: 1,
      title: "Macas → Maizal",
      description: "Llegada a Puerto Morona y desayuno. Traslado en canoa desde la comunidad de San Pedro hasta Maizal. Almuerzo típico, visita a la comunidad (iglesia, río Tsuirim) y cena de bienvenida. Alojamiento en cabañas."
    },
    {
      day: 2,
      title: "Expedición a Aguas Termales",
      description: "Desayuno y caminata por bosque primario hacia las aguas termales. Disfruta de cascadas y un baño relajante en aguas rejuvenecedoras. Regreso a las cabañas para cena y descanso."
    },
    {
      day: 3,
      title: "Tour de Cascadas",
      description: "Desayuno y caminata hacia impresionantes cascadas. Baño en balneario natural del río Mangosiza y refrigerio amazónico. Cena de despedida en la comunidad."
    },
    {
      day: 4,
      title: "Regreso a Macas",
      description: "Desayuno y viaje en canoa de regreso. Parada en la hermosa Laguna de Ayauch. Continuación del viaje hasta Macas. Fin de nuestros servicios."
    }
  ],
  image: "/enchanted-corn-field-amazon-ecuador.jpg", // Puedes cambiar esta imagen por una real del tour
  gallery: [
    "/shuar-community-ecuador-amazon.jpg",
    "/amazon-thermal-waters-ecuador.jpg",
    "/waterfall-swimming-ecuador.jpg",
    "/ayauch-lagoon-ecuador.jpg",
    "/canoe-amazon-river-ecuador.jpg"
  ],
  highlights: [
    "Convivencia auténtica con familia Shuar",
    "Aguas termales naturales en plena selva",
    "Cascadas y balnearios naturales",
    "Laguna de Ayauch – paisaje único",
    "Transporte tradicional en canoa",
    "Gastronomía típica amazónica"
  ],
  whatToBring: [
    "Billetes en pequeñas denominaciones",
    "Medicinas personales",
    "Linterna",
    "Binoculares",
    "Sombrero o gorra",
    "Protector solar",
    "Zapatos deportivos",
    "Pantalones largos y cortos",
    "Camisetas ligeras",
    "Fundas plásticas (para humedad)",
    "Mochila pequeña",
    "Botas de caucho (se prestan, pero recomendado llevar)"
  ],
  safetyInfo: [
    "Guías locales certificados en primeros auxilios",
    "Botiquín de emergencia disponible",
    "Transporte fluvial con chalecos salvavidas",
    "Alojamiento seguro en cabañas comunitarias",
    "Comunicación vía radio en zonas remotas"
  ],
  faqs: [
    {
      question: "¿Cuántas noches se duerme en la comunidad?",
      answer: "Se duermen 3 noches en cabañas comunitarias en Maizal."
    },
    {
      question: "¿Es necesario saber nadar?",
      answer: "No es obligatorio, pero hay oportunidades para nadar en ríos y cascadas. Siempre bajo supervisión."
    },
    {
      question: "¿Qué tipo de comida se sirve?",
      answer: "Comida típica amazónica preparada por familias Shuar con ingredientes locales: yuca, plátano, pescado, gallina de monte, etc."
    }
  ],
  testimonials: [
    {
      name: "María González",
      rating: 5,
      comment: "Una experiencia transformadora. La familia Shuar nos trató como parte de la suya. Las aguas termales son mágicas.",
      date: "Marzo 2025"
    },
    {
      name: "Carlos Ramírez",
      rating: 5,
      comment: "Perfecto equilibrio entre aventura y cultura. Los paisajes son increíbles y el guía fue excepcional.",
      date: "Febrero 2025"
    }
  ],
  bestTimeToVisit: "Junio - Septiembre (temporada seca, menor lluvia)",
  physicalRequirements: "Condición física moderada. Incluye caminatas de 1-3 horas en terreno irregular y traslados en canoa."
  },
  {
  id: 2,
  slug: "convivencia-familia-shuar",
  name: "Tour en Convivencia con la Familia Shuar",
  shortDescription: "Vive 3 días de inmersión cultural y natural con una familia Shuar en plena Amazonía",
  fullDescription:
    "Sumérgete en la auténtica vida en la selva amazónica y descubre la fascinante cultura de la familia Shuar. Durante 3 días y 2 noches, te alojarás en cabañas a orillas del río Yuquipa, aprenderás sobre plantas medicinales, participarás en actividades tradicionales como la cerbatana y la elaboración de artesanías, disfrutarás de tubing, canoa, ceremonias sagradas y terapia de barro, todo en un entorno de naturaleza exuberante y conexión cultural profunda.",
  price: 180,
  duration: "3 días / 2 noches",
  minPax: 3,
  difficulty: "Moderado",
  includes: [
    "2 noches de alojamiento en cabañas Shuar",
    "Alimentación completa (desayuno, almuerzo, cena)",
    "Agua embotellada",
    "Botas de caucho y linterna",
    "Guía local Shuar",
    "Transporte privado desde/hacia Macas",
    "Todas las actividades descritas en el itinerario",
    "Seguro de viaje"
  ],
  notIncludes: [
    "Bebidas alcohólicas",
    "Propinas para guías o anfitriones",
    "Gastos personales",
    "Medicamentos personales"
  ],
  itinerary: [
    {
      day: 1,
      title: "Bienvenida y Caminata por la Selva",
      description:
        "Bienvenida en Tsuirim Viajes a las 8:30. Entrega de equipo (botas, linterna). Traslado a la comunidad de Buena Esperanza y caminata de 30 min a las Cabañas Etsa. Refrigerio de bienvenida, caminata explicativa por la selva (flora, plantas medicinales, frutas silvestres). Almuerzo típico Shuar, actividades tradicionales (artesanías, cerbatana) y baño refrescante. Cena y caminata nocturna opcional o fogata."
    },
    {
      day: 2,
      title: "Aventura Acuática y Ceremonia Sagrada",
      description:
        "Desayuno y caminata río arriba para tubing. Almuerzo y paseo en canoa con peque peque. Visita a la cascada sagrada para ritual del tabaco y ceremonia tradicional, seguido de baño rejuvenecedor. Terapia de barro revitalizante. Cena y caminata nocturna opcional."
    },
    {
      day: 3,
      title: "Despedida Cultural",
      description:
        "Desayuno y caminata al mirador para observar el valle del Yuquipa. Visita a la huerta Shuar y participación en la preparación de comida típica. Programa cultural de despedida con saludo, ceremonia en la cascada y bailes tradicionales. Visita a otra comunidad Shuar y retorno a Macas. Fin del tour."
    }
  ],
  image: "/shuar-indigenous-family-amazon-ecuador-cultural-ex.jpg",
  gallery: [
    "/shuar-indigenous-family-amazon-ecuador-cultural-ex.jpg",
    "/shuar-community-ecuador-amazon.jpg",
    "/indigenous-ceremony-ecuador-amazon.jpg",
    "/tubing-river-yuquipa-ecuador.jpg",
    "/shuar-huerta-agriculture-amazon.jpg"
  ],
  highlights: [
    "Convivencia real con familia Shuar",
    "Ceremonias tradicionales y rituales sagrados",
    "Aprendizaje de plantas medicinales y agricultura",
    "Actividades acuáticas: tubing y canoa",
    "Terapia de barro natural",
    "Mirador con vista al valle del Yuquipa"
  ],
  whatToBring: [
    "Billetes en pequeñas denominaciones",
    "Medicinas personales",
    "Linterna (aunque se presta)",
    "Binoculares",
    "Sombrero o gorra",
    "Protector solar",
    "Ropa ligera y pantalones largos",
    "Zapatos deportivos",
    "Traje de baño",
    "Toalla",
    "Mochila pequeña",
    "Fundas plásticas para proteger pertenencias"
  ],
  safetyInfo: [
    "Guías Shuar certificados en primeros auxilios",
    "Botiquín de emergencia disponible",
    "Actividades supervisadas en todo momento",
    "Comunicación vía radio en zonas remotas",
    "Respeto a protocolos culturales y ambientales"
  ],
  faqs: [
    {
      question: "¿Es necesario hablar Shuar?",
      answer: "No. El guía traduce y la familia anfitriona habla español básico. Se fomenta el intercambio cultural con respeto."
    },
    {
      question: "¿Las cabañas tienen baño?",
      answer: "Sí, cuentan con baños ecológicos básicos pero funcionales. El agua es de río o lluvia filtrada."
    },
    {
      question: "¿Puedo tomar fotos durante las ceremonias?",
      answer: "Solo con permiso explícito. Algunas ceremonias son sagradas y no se permiten fotos."
    }
  ],
  testimonials: [
    {
      name: "Ana Martínez",
      rating: 5,
      comment: "Una experiencia transformadora. La familia Shuar nos recibió con tanto cariño. Aprendí mucho sobre su cultura.",
      date: "Abril 2024"
    },
    {
      name: "Roberto Silva",
      rating: 5,
      comment: "Increíble inmersión cultural. Las ceremonias nocturnas fueron mágicas. Totalmente recomendado.",
      date: "Marzo 2024"
    }
  ],
  bestTimeToVisit: "Todo el año (la experiencia cultural no depende del clima)",
  physicalRequirements: "Condición física moderada. Incluye caminatas de 30-60 minutos, tubing y actividades en río."
},
  {
  id: 3,
  slug: "rio-yuquipa",
  name: "Tour Río Yuquipa",
  shortDescription: "Aventura de 2 días en la selva con cultura Shuar, tubing, canoa y ceremonias tradicionales",
  fullDescription:
    "Embárcate en una aventura única en el corazón de la selva amazónica con nuestro Tour Río Yuquipa. Durante 2 días y 1 noche, te alojarás en cabañas Shuar, navegarás en canoa, practicarás tubing, visitarás la cascada sagrada, participarás en rituales tradicionales como el del tabaco, disfrutarás terapia de barro y te sumergirás en la unión de los ríos Yuquipa y Wuichimi. Una experiencia que combina naturaleza, cultura y aventura auténtica.",
  price: 120,
  duration: "2 días / 1 noche",
  minPax: 3,
  difficulty: "Moderado",
  includes: [
    "1 noche de alojamiento en cabañas Shuar",
    "Alimentación completa (desayuno, almuerzo, cena)",
    "Agua embotellada",
    "Botas resistentes",
    "Guía local Shuar",
    "Transporte privado desde/hacia Macas",
    "Todas las actividades descritas en el itinerario",
    "Seguro de viaje"
  ],
  notIncludes: [
    "Bebidas alcohólicas",
    "Propinas para guías o anfitriones",
    "Gastos personales",
    "Medicamentos personales"
  ],
  itinerary: [
    {
      day: 1,
      title: "Bienvenida y Inmersión en la Selva",
      description:
        "Bienvenida en la agencia con explicación del itinerario y entrega de botas. Traslado a la comunidad Shuar y caminata breve a las cabañas. Refrigerio, caminata explicativa por la selva (plantas medicinales, frutas silvestres). Elaboración de artesanías, paseo en canoa y baño en la isla. Cena con música y caminata nocturna opcional o fogata."
    },
    {
      day: 2,
      title: "Aventura Acuática y Ceremonia de Despedida",
      description:
        "Desayuno y caminata río arriba para tubing. Visita a la cascada sagrada con ritual del tabaco y ceremonia tradicional, seguido de baño refrescante. Almuerzo y terapia de barro revitalizante. Baño en la unión de los ríos Yuquipa y Wuichimi. Programa cultural con música y danzas Shuar. Despedida y retorno a Macas."
    }
  ],
  image: "/yuquipa-river-amazon-ecuador-kayaking.jpg",
  gallery: [
    "/yuquipa-river-amazon-ecuador-kayaking.jpg",
    "/shuar-cabins-river-yuquipa.jpg",
    "/tubing-amazon-river-ecuador.jpg",
    "/shuar-ceremony-tobacco-ritual.jpg",
    "/mud-therapy-amazon-ecuador.jpg"
  ],
  highlights: [
    "Paseo en canoa por el río Yuquipa",
    "Tubing en aguas amazónicas",
    "Ritual del tabaco en cascada sagrada",
    "Terapia de barro natural",
    "Baño en la unión de dos ríos",
    "Programa cultural con danzas Shuar"
  ],
  whatToBring: [
    "Billetes en pequeñas denominaciones",
    "Medicinas personales",
    "Linterna",
    "Binoculares",
    "Sombrero o gorra",
    "Protector solar",
    "Ropa ligera y pantalones largos",
    "Zapatos deportivos",
    "Traje de baño",
    "Toalla",
    "Mochila pequeña",
    "Fundas plásticas para proteger pertenencias"
  ],
  safetyInfo: [
    "Guías Shuar certificados en primeros auxilios",
    "Actividades acuáticas supervisadas",
    "Equipo de seguridad para tubing",
    "Comunicación vía radio en zonas remotas",
    "Respeto a protocolos culturales y ambientales"
  ],
  faqs: [
    {
      question: "¿Es necesario saber nadar?",
      answer: "Sí, se recomienda saber nadar ya que incluye tubing, canoa y baños en ríos. Siempre se usa supervisión y precaución."
    },
    {
      question: "¿Las cabañas tienen electricidad?",
      answer: "No, el alojamiento es rústico y sin electricidad, lo que permite una desconexión total y conexión con la naturaleza."
    },
    {
      question: "¿Puedo participar en el ritual del tabaco si no fumo?",
      answer: "Sí, el ritual es simbólico y cultural, no implica fumar. Se respeta la decisión de cada participante."
    }
  ],
  testimonials: [
    {
      name: "Luis Pérez",
      rating: 5,
      comment: "¡Qué aventura! El río es hermoso y los guías muy profesionales. Una experiencia inolvidable.",
      date: "Mayo 2024"
    },
    {
      name: "Elena Rojas",
      rating: 5,
      comment: "La ceremonia en la cascada fue mágica. Dormir en las cabañas sin ruido ni luz artificial fue sanador.",
      date: "Junio 2024"
    }
  ],
  bestTimeToVisit: "Junio - Noviembre (temporada de menor lluvia, ríos con buen caudal)",
  physicalRequirements: "Condición física moderada. Incluye caminatas, tubing y actividades en río."
},
  {
  id: 4,
  slug: "cueva-tayos-pastaza",
  name: "Tour Cueva de los Tayos (Pastaza)",
  shortDescription: "Explora dos cuevas legendarias y observa las aves tayos en un tour de 2 días en Pastaza",
  fullDescription:
    "Sumérgete en la aventura de explorar la enigmática Cueva de los Tayos en Pastaza, un sistema de cavernas habitado por las misteriosas aves tayos. Durante 2 días y 1 noche, caminarás por senderos ecológicos, observarás fauna amazónica, explorarás formaciones geológicas únicas como estalactitas y estalagmitas, y disfrutarás de la hospitalidad en cabañas rústicas. Una experiencia de espeleología y conexión con la naturaleza en su estado más puro.",
  price: 140,
  duration: "2 días / 1 noche",
  minPax: 3,
  difficulty: "Difícil",
  includes: [
    "1 noche de alojamiento en cabañas rústicas",
    "Alimentación completa (desayuno, almuerzo, cena)",
    "Agua embotellada",
    "Guía especializado en espeleología",
    "Charlas técnicas antes de cada ingreso a cueva",
    "Transporte privado desde/hacia Macas",
    "Todas las actividades descritas en el itinerario",
    "Seguro de viaje"
  ],
  notIncludes: [
    "Ropa adecuada para cuevas (se ensucia fácilmente)",
    "Botas de caucho o zapatos resistentes",
    "Linterna personal (aunque se recomienda llevar de respaldo)",
    "Propinas",
    "Gastos personales"
  ],
  itinerary: [
    {
      day: 1,
      title: "Llegada y Primera Exploración",
      description:
        "Concentración en Tsuirim Viajes o hotel elegido. Traslado a la entrada de la cueva y caminata por sendero ecológico hasta las cabañas. Refrigerio y caminata a orillas del río Pastaza. Visita a la primera Cueva de los Tayos con charla técnica previa. Exploración de formaciones geológicas y observación de aves tayos. Retorno a cabañas, baño, cena y fogata nocturna."
    },
    {
      day: 2,
      title: "Segunda Cueva y Retorno",
      description:
        "Desayuno y caminata por el bosque con observación de fauna (monos, aves). Charla técnica y exploración de la segunda Cueva de los Tayos, admirando estalactitas, estalagmitas y otras maravillas subterráneas. Retorno a cabañas, almuerzo y despedida. Traslado de regreso a Macas."
    }
  ],
  image: "/tayos-cave-pastaza-ecuador-mysterious-cavern.jpg",
  gallery: [
    "/tayos-cave-pastaza-ecuador-mysterious-cavern.jpg",
    "/cave-exploration-ecuador-amazon.jpg",
    "/tayos-birds-cave.jpg",
    "/stalactites-stalagmites-ecuador-cave.jpg",
    "/pastaza-river-trail-ecuador.jpg"
  ],
  highlights: [
    "Exploración de dos cuevas distintas",
    "Observación de aves tayos en su hábitat natural",
    "Formaciones geológicas: estalactitas y estalagmitas",
    "Caminatas por senderos ecológicos del río Pastaza",
    "Avistamiento de fauna amazónica (monos, aves)",
    "Noche en cabañas rústicas con fogata"
  ],
  whatToBring: [
    "Ropa que pueda ensuciarse (de preferencia oscura)",
    "Botas de caucho o zapatos cerrados resistentes",
    "Ropa de cambio completa",
    "Linterna de respaldo",
    "Guantes (opcional, para gatear)",
    "Mochila pequeña",
    "Cámara con protección",
    "Medicamentos personales",
    "Repelente de insectos"
  ],
  safetyInfo: [
    "Guías certificados en espeleología y rescate",
    "Charlas técnicas obligatorias antes de ingresar",
    "Grupos pequeños (máx. 8 personas)",
    "Equipo de seguridad básico disponible",
    "No recomendado para personas con claustrofobia"
  ],
  faqs: [
    {
      question: "¿Qué son las aves tayos?",
      answer: "Son aves nocturnas que habitan en las cuevas y usan ecolocalización, similar a los murciélagos. Son una especie icónica de la Amazonía ecuatoriana."
    },
    {
      question: "¿Es necesario experiencia en espeleología?",
      answer: "No, pero sí buena condición física. El guía te instruirá en todo momento. Se requiere gatear y caminar en espacios estrechos."
    },
    {
      question: "¿Hay señal de celular en la zona?",
      answer: "No, la zona es remota y sin cobertura. Es una oportunidad perfecta para desconectar."
    }
  ],
  testimonials: [
    {
      name: "Diego Morales",
      rating: 5,
      comment: "Aventura extrema pero segura. Las formaciones en las cuevas son impresionantes. Guías muy profesionales.",
      date: "Abril 2024"
    },
    {
      name: "Andrés Villacrés",
      rating: 5,
      comment: "Aventura extrema inolvidable. Las cuevas son impresionantes y los tayos son fascinantes.",
      date: "Septiembre 2024"
    }
  ],
  bestTimeToVisit: "Todo el año (el interior de las cuevas no se ve afectado por la lluvia)",
  physicalRequirements: "Excelente condición física. Incluye caminatas largas, gateo y movimientos en espacios estrechos. No apto para claustrofóbicos."
},
  {
  id: 5,
  slug: "city-linea",
  name: "Tour City Línea",
  shortDescription: "Descubre la esencia de Macas: historia, cultura, miradores y cascadas en un solo día",
  fullDescription:
    "Explora los encantos de la ciudad de Macas en un recorrido completo que combina historia, cultura y naturaleza. Desde la zona comercial hasta las impresionantes cascadas de Kintia Panki, pasarás por el Parque Central, la Catedral Purísima, el Mirador del Quílamo, el Rancho Fátima y disfrutarás de un programa cultural con música y danzas típicas. Ideal para quienes quieren conocer lo mejor de Macas en un solo día.",
  price: 60,
  duration: "1 día (8 horas)",
  minPax: 3,
  difficulty: "Fácil",
  includes: [
    "Guía turístico local",
    "Transporte urbano y rural",
    "Entradas a todos los atractivos",
    "Almuerzo típico",
    "Participación en ceremonia en Kintia Panki",
    "Programa cultural (música y danzas)",
    "Seguro de viaje"
  ],
  notIncludes: [
    "Bebidas alcohólicas",
    "Propinas",
    "Gastos personales",
    "Compras en el mercado"
  ],
  itinerary: [
    {
      day: 1,
      title: "Descubriendo Macas",
      description:
        "Inicio en la zona comercial de Macas. Caminata por el Pasaje Domingo Comin hacia el Parque Central. Visita a la Catedral Purísima. Recreación en el Parque Recreacional con piscinas y museo local. Subida al Mirador del Quílamo para vistas panorámicas. Visita al Rancho Fátima para conocer la vida rural. Almuerzo típico. Traslado a las cascadas Kintia Panki para ceremonia especial. Programa cultural con música y danzas tradicionales. Retorno a Macas."
    }
  ],
  image: "/macas-city-ecuador-urban-amazon-tour.jpg",
  gallery: [
    "/macas-city-ecuador-urban-amazon-tour.jpg",
    "/macas-cathedral-purisima-ecuador.jpg",
    "/quilamo-viewpoint-macas.jpg",
    "/kintia-panki-waterfall-ceremony.jpg",
    "/rancho-fatima-macas-rural.jpg"
  ],
  highlights: [
    "Catedral Purísima de Macas",
    "Mirador del Quílamo con vista panorámica",
    "Cascadas Kintia Panki y ceremonia tradicional",
    "Experiencia rural en Rancho Fátima",
    "Programa cultural con danzas típicas",
    "Museo local y piscinas recreativas"
  ],
  whatToBring: [
    "Ropa cómoda y ligera",
    "Zapatos para caminar",
    "Sombrero o gorra",
    "Protector solar",
    "Cámara fotográfica",
    "Dinero en efectivo para compras",
    "Botella de agua reutilizable"
  ],
  safetyInfo: [
    "Tour urbano y rural completamente seguro",
    "Apto para todas las edades",
    "Transporte con seguro y conductor certificado",
    "Guías capacitados en primeros auxilios"
  ],
  faqs: [
    {
      question: "¿Incluye tiempo libre para compras?",
      answer: "Sí, se incluye una parada en la zona comercial al inicio y al final del tour."
    },
    {
      question: "¿Es apto para personas mayores?",
      answer: "Sí, el tour es de dificultad fácil. Solo requiere caminatas cortas en terreno plano."
    },
    {
      question: "¿Se puede participar en la ceremonia si no soy religioso?",
      answer: "Sí, la ceremonia es cultural y respetuosa. Es una ofrenda a la naturaleza, abierta a todos."
    }
  ],
  testimonials: [
    {
      name: "Patricia Vega",
      rating: 5,
      comment: "Excelente introducción a Macas. El guía conocía muchas historias interesantes de la ciudad.",
      date: "Mayo 2024"
    },
    {
      name: "Jorge Mendoza",
      rating: 5,
      comment: "Me encantó la mezcla de ciudad y naturaleza. Las cascadas Kintia Panki son espectaculares.",
      date: "Julio 2024"
    }
  ],
  bestTimeToVisit: "Todo el año",
  physicalRequirements: "Mínimo. Caminatas cortas en terreno urbano y rural. Ideal para familias."
},
  {
  id: 6,
  slug: "ciudad-selva-rio",
  name: "Tour de Ciudad, Selva y Río",
  shortDescription: "Descubre la magia de Macas, la selva amazónica y el río Seipa en un solo día",
  fullDescription:
    "Sumérgete en la belleza y diversidad de Morona Santiago con este tour integral de 8 horas. Comienza con un recorrido por los atractivos urbanos de Macas, continúa con una inmersión cultural en una comunidad Shuar (incluyendo bautizo tradicional y caminata por la selva), y culmina con tiempo libre en el balneario natural del río Seipa, donde podrás disfrutar de tubing, natación, senderos y más. Una experiencia completa que combina ciudad, cultura y naturaleza.",
  price: 60,
  duration: "1 día (8 horas)",
  minPax: 3,
  difficulty: "Moderado",
  includes: [
    "Transporte privado",
    "Guía turístico bilingüe",
    "Recorrido por la ciudad de Macas",
    "Visita a comunidad Shuar",
    "Bautizo Shuar tradicional",
    "Caminata explicativa por la selva",
    "Programa cultural (música y danzas)",
    "Almuerzo típico",
    "Acceso al balneario del río Seipa",
    "Actividades en el río: tubing, natación, senderos",
    "Seguro de viaje"
  ],
  notIncludes: [
    "Bebidas alcohólicas",
    "Propinas",
    "Gastos personales",
    "Artículos de higiene personal"
  ],
  itinerary: [
    {
      day: 1,
      title: "Ciudad, Selva y Río en un Día",
      description:
        "9:00 – Recepción y recorrido urbano por Macas: Parque Central, Catedral, Parque Recreacional y Mirador del Quílamo. Traslado a comunidad Shuar para bienvenida tradicional y bautizo Shuar. Caminata explicativa por la selva (flora y fauna). Programa cultural con música, danzas y sesión de fotos. Almuerzo típico. Tarde en el balneario del río Seipa: tubing, casa del árbol, tarabita, natación, senderos naturales y áreas deportivas. Retorno a Macas."
    }
  ],
  image: "/ecuador-amazon-city-jungle-river-combined-tour.jpg",
  gallery: [
    "/ecuador-amazon-city-jungle-river-combined-tour.jpg",
    "/macas-city-view-ecuador.jpg",
    "/shuar-baptism-ceremony-amazon.jpg",
    "/seipa-river-balneario-ecuador.jpg",
    "/tubing-seipa-river-amazon.jpg"
  ],
  highlights: [
    "Recorrido completo por Macas",
    "Bautizo Shuar tradicional",
    "Caminata en selva primaria",
    "Programa cultural con danzas autóctonas",
    "Balneario del río Seipa con múltiples actividades",
    "Tubing, natación y senderos naturales"
  ],
  whatToBring: [
    "Ropa cómoda y de cambio",
    "Traje de baño",
    "Toalla",
    "Zapatos cerrados y sandalias",
    "Protector solar",
    "Repelente de insectos",
    "Cámara fotográfica",
    "Dinero en efectivo para compras"
  ],
  safetyInfo: [
    "Guías certificados en primeros auxilios",
    "Actividades acuáticas supervisadas",
    "Transporte seguro y con seguro",
    "Respeto a protocolos culturales Shuar"
  ],
  faqs: [
    {
      question: "¿El bautizo Shuar es obligatorio?",
      answer: "Es parte de la experiencia cultural, pero siempre se respeta la decisión del visitante. Es simbólico y respetuoso."
    },
    {
      question: "¿Puedo hacer todas las actividades en el río?",
      answer: "Sí, todas son opcionales y están incluidas. Puedes elegir según tu interés y condición física."
    },
    {
      question: "¿Es apto para niños?",
      answer: "Sí, es ideal para familias. Las actividades son seguras y adaptadas a todas las edades."
    }
  ],
  testimonials: [
    {
      name: "Fernando Castro",
      rating: 5,
      comment: "El mejor tour para conocer la región en un día. Muy bien organizado y variado.",
      date: "Junio 2024"
    },
    {
      name: "Lucía Méndez",
      rating: 5,
      comment: "Me encantó el bautizo Shuar y el río Seipa es hermoso. ¡Totalmente recomendado para familias!",
      date: "Agosto 2024"
    }
  ],
  bestTimeToVisit: "Junio - Octubre (temporada seca, ríos con buen caudal)",
  physicalRequirements: "Condición física básica. Incluye caminatas cortas y actividades acuáticas suaves."
},
  {
  id: 7,
  slug: "cascadas",
  name: "Tour de Cascadas",
  shortDescription: "Descubre la cascada de los Chinimpis y la cultura Shuar en un tour de un día en plena Amazonía",
  fullDescription:
    "Sumérgete en la majestuosidad de la selva amazónica con nuestro Tour de Cascadas. Durante este recorrido de un día, caminarás por bosque primario hasta la impresionante cascada de los Chinimpis —conocida por sus golondrinas—, disfrutarás de un baño refrescante, aprenderás sobre la flora local y vivirás una auténtica inmersión cultural Shuar con ceremonia del tabaco, ritual en la cascada, bautizo tradicional y programa cultural con música y danzas. Una experiencia que conecta naturaleza, espiritualidad y tradición.",
  price: 60,
  duration: "1 día (8 horas)",
  minPax: 3,
  difficulty: "Moderado",
  includes: [
    "Transporte desde/hacia Macas",
    "Guía local Shuar",
    "Botas resistentes",
    "Refrigerio de bienvenida",
    "Almuerzo típico",
    "Ceremonia del tabaco",
    "Ritual en la cascada",
    "Programa cultural (bautizo, música y danzas)",
    "Sesión de fotos",
    "Seguro de viaje"
  ],
  notIncludes: [
    "Bebidas alcohólicas",
    "Propinas",
    "Gastos personales",
    "Medicamentos personales"
  ],
  itinerary: [
    {
      day: 1,
      title: "Aventura en la Cascada de los Chinimpis",
      description:
        "Bienvenida en la agencia con explicación del itinerario y entrega de botas. Traslado a la población de Musap y caminata hacia las cabañas Shuar. Saludo tradicional y refrigerio. Caminata por bosque primario hasta la cascada de los Chinimpis, con vistas al valle del río Macuma. Explicación sobre flora local. Baño en aguas cristalinas. Regreso para almuerzo típico. Ceremonia del tabaco y ritual espiritual en la cascada. Programa cultural con bautizo Shuar, música y danzas. Sesión de fotos y retorno a Macas."
    }
  ],
  image: "/amazon-waterfalls-ecuador-jungle-cascades.jpg",
  gallery: [
    "/amazon-waterfalls-ecuador-jungle-cascades.jpg",
    "/chinimpis-waterfall-swallows-ecuador.jpg",
    "/shuar-tobacco-ceremony-amazon.jpg",
    "/shuar-baptism-cultural-program.jpg",
    "/macuma-valley-view-amazon-ecuador.jpg"
  ],
  highlights: [
    "Cascada de los Chinimpis con golondrinas",
    "Vistas panorámicas del valle del río Macuma",
    "Ceremonia del tabaco tradicional",
    "Ritual espiritual en la cascada",
    "Bautizo y danzas culturales Shuar",
    "Inmersión completa en naturaleza y cultura"
  ],
  whatToBring: [
    "Ropa cómoda y ligera",
    "Traje de baño",
    "Toalla",
    "Zapatos deportivos (además de las botas prestadas)",
    "Sombrero o gorra",
    "Protector solar",
    "Cámara fotográfica",
    "Dinero en efectivo",
    "Mochila pequeña"
  ],
  safetyInfo: [
    "Guías Shuar certificados en primeros auxilios",
    "Senderos supervisados y seguros",
    "Actividades culturales respetuosas y explicadas",
    "Botiquín básico disponible",
    "Comunicación constante con el grupo"
  ],
  faqs: [
    {
      question: "¿Qué son las 'golondrinas de la cascada'?",
      answer: "Son aves que anidan en las paredes de la cascada de los Chinimpis. Su vuelo constante alrededor del agua da nombre al lugar."
    },
    {
      question: "¿Puedo participar en la ceremonia si no soy religioso?",
      answer: "Sí, las ceremonias son culturales y espirituales, no religiosas. Se respetan todas las creencias."
    },
    {
      question: "¿La caminata es difícil?",
      answer: "Es de dificultad moderada: senderos naturales con raíces y pendientes suaves. Dura aproximadamente 45-60 minutos ida."
    }
  ],
  testimonials: [
    {
      name: "Sandra López",
      rating: 5,
      comment: "Las cascadas son hermosas. Nadamos en aguas cristalinas. Una experiencia refrescante.",
      date: "Julio 2024"
    },
    {
      name: "Miguel Ángel Torres",
      rating: 5,
      comment: "La ceremonia en la cascada fue profunda y respetuosa. Sentí una verdadera conexión con la naturaleza.",
      date: "Agosto 2024"
    }
  ],
  bestTimeToVisit: "Junio - Septiembre (temporada seca, mejor visibilidad de aves y menor lodo)",
  physicalRequirements: "Condición física básica. Caminatas de 1 hora en senderos naturales con terreno irregular."
},
  {
    id: 8,
    slug: "selva",
    name: "Tour de Selva",
    shortDescription: "Inmersión total en la selva amazónica ecuatoriana",
    fullDescription:
      "Adéntrate en lo profundo de la selva amazónica para una experiencia de inmersión total. Aprende sobre la flora y fauna, técnicas de supervivencia y la importancia de conservar este ecosistema único.",
    price: 110,
    duration: "1 día (8 horas)",
    minPax: 3,
    difficulty: "Moderado",
    includes: [
      "Transporte desde Macas",
      "Guía naturalista experto",
      "Almuerzo en la selva",
      "Equipo de caminata",
      "Repelente de insectos",
      "Seguro de viaje",
    ],
    notIncludes: ["Botas de caucho", "Ropa de cambio", "Propinas"],
    itinerary: [
      {
        day: 1,
        title: "Inmersión en la Selva",
        description:
          "Salida desde Macas hacia la selva primaria. Caminata interpretativa aprendiendo sobre flora y fauna. Observación de aves y mamíferos. Técnicas de supervivencia. Almuerzo en campamento. Retorno a Macas.",
      },
    ],
    image: "/amazon-rainforest-jungle-trek-ecuador-wildlife.jpg",
    gallery: [
      "/amazon-rainforest-jungle-trek-ecuador-wildlife.jpg",
      "/amazon-jungle-trek-wildlife.jpg",
      "/placeholder.svg?height=400&width=600",
    ],
    highlights: ["Selva primaria", "Biodiversidad única", "Observación de fauna", "Técnicas de supervivencia"],
    whatToBring: [
      "Botas de caucho",
      "Ropa de manga larga",
      "Pantalón largo",
      "Repelente adicional",
      "Binoculares (opcional)",
      "Cámara con zoom",
    ],
    safetyInfo: [
      "Guías expertos en flora y fauna",
      "Botiquín con antihistamínicos",
      "Protocolo de seguridad en selva",
      "Comunicación por radio",
    ],
    faqs: [
      {
        question: "¿Veré animales salvajes?",
        answer:
          "Hay buenas probabilidades de ver monos, aves, insectos y huellas de mamíferos. La fauna es impredecible.",
      },
      {
        question: "¿Es seguro?",
        answer: "Sí, los guías conocen la selva perfectamente y seguimos protocolos de seguridad estrictos.",
      },
    ],
    testimonials: [
      {
        name: "Miguel Ángel Torres",
        rating: 5,
        comment:
          "Experiencia auténtica en la selva. Vimos monos, tucanes y aprendimos mucho sobre plantas medicinales.",
        date: "Agosto 2024",
      },
    ],
    bestTimeToVisit: "Todo el año (cada estación ofrece experiencias diferentes)",
    physicalRequirements: "Buena condición física. Caminatas de 3-4 horas en terreno irregular.",
  },
  {
    id: 9,
    slug: "cueva-tayos",
    name: "Tour Cueva de los Tayos",
    shortDescription: "Explora las enigmáticas Cuevas de los Tayos",
    fullDescription:
      "Descubre las misteriosas Cuevas de los Tayos, un sistema de cavernas que ha fascinado a exploradores y científicos. Observa las aves tayos y las impresionantes formaciones rocosas en esta aventura subterránea.",
    price: 130,
    duration: "1 día (9 horas)",
    minPax: 3,
    difficulty: "Difícil",
    includes: [
      "Transporte desde Macas",
      "Guía especializado",
      "Equipo de espeleología completo",
      "Almuerzo",
      "Refrigerios",
      "Seguro de viaje",
    ],
    notIncludes: ["Ropa adecuada", "Botas", "Propinas"],
    itinerary: [
      {
        day: 1,
        title: "Expedición a las Cuevas",
        description:
          "Salida desde Macas. Caminata de aproximación. Equipamiento y briefing de seguridad. Exploración de las cuevas con guía experto. Observación de tayos y formaciones. Almuerzo. Retorno a Macas.",
      },
    ],
    image: "/tayos-cave-ecuador-amazon-exploration.jpg",
    gallery: [
      "/tayos-cave-ecuador-amazon-exploration.jpg",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
    ],
    highlights: ["Sistema de cavernas único", "Aves tayos nocturnas", "Formaciones geológicas", "Aventura extrema"],
    whatToBring: [
      "Ropa que pueda ensuciarse",
      "Botas resistentes",
      "Ropa de cambio completa",
      "Linterna de respaldo",
      "Guantes",
    ],
    safetyInfo: [
      "Equipo certificado internacionalmente",
      "Guías con certificación en espeleología",
      "Grupos máximo de 8 personas",
      "No apto para claustrofóbicos",
    ],
    faqs: [
      {
        question: "¿Qué tan difícil es?",
        answer: "Requiere gatear, trepar y caminar en espacios estrechos. Necesitas buena condición física y mental.",
      },
      {
        question: "¿Qué son los tayos?",
        answer: "Son aves nocturnas que habitan en las cuevas. Usan ecolocalización como los murciélagos.",
      },
    ],
    testimonials: [
      {
        name: "Andrés Villacrés",
        rating: 5,
        comment: "Aventura extrema inolvidable. Las cuevas son impresionantes y los tayos son fascinantes.",
        date: "Septiembre 2024",
      },
    ],
    bestTimeToVisit: "Todo el año",
    physicalRequirements: "Excelente condición física y mental. No apto para personas con claustrofobia.",
  },
]
