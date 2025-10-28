"use client"

import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"

export function TestimonialsHome() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const testimonials = [
    {
      name: "María González",
      location: "Quito, Ecuador",
      rating: 5,
      text: "Una experiencia inolvidable en la Amazonía. Los guías son muy profesionales y conocedores de la zona. ¡Totalmente recomendado!",
      avatar: "/smiling-woman-avatar.png",
      tour: "Tour Río Yuquipa",
      date: "Marzo 2024",
    },
    {
      name: "Carlos Mendoza",
      location: "Guayaquil, Ecuador",
      rating: 5,
      text: "El tour con la familia Shuar fue una experiencia cultural única. Aprendimos mucho sobre sus tradiciones y la selva amazónica.",
      avatar: "/smiling-man-avatar.png",
      tour: "Tour Familia Shuar",
      date: "Febrero 2024",
    },
    {
      name: "Ana Rodríguez",
      location: "Cuenca, Ecuador",
      rating: 5,
      text: "Las cascadas son espectaculares y el servicio es de primera. Tsuirim Travel superó todas nuestras expectativas.",
      avatar: "/woman-happy-avatar.jpg",
      tour: "Tour de Cascadas",
      date: "Enero 2024",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-[#FF6B35] text-sm font-bold mb-2 tracking-wider uppercase">Testimonios Reales</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Lo Que Dicen Nuestros <span className="text-[#FF6B35]">Viajeros</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Experiencias auténticas de personas que han vivido la magia de la Amazonía con nosotros
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-2 hover:border-[#FF6B35] transition-all duration-300 hover:shadow-2xl relative overflow-hidden"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] transition-all duration-300 ${
                  hoveredIndex === index ? "h-2" : "h-1"
                }`}
              />
              <CardContent className="p-6">
                <Quote className="w-10 h-10 text-[#FF6B35]/20 mb-4" />

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FFB800] text-[#FFB800]" />
                  ))}
                </div>

                <p className="text-foreground leading-relaxed mb-6 text-base italic">"{testimonial.text}"</p>

                <div className="flex items-center gap-4 pt-4 border-t">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-3 border-[#FF6B35] shadow-md"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    <p className="text-xs text-[#FF6B35] font-semibold mt-1">{testimonial.tour}</p>
                  </div>
                </div>

                <div className="mt-3 text-xs text-muted-foreground text-right">{testimonial.date}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 px-6 py-3 rounded-full">
            <Star className="w-5 h-5 fill-[#FFB800] text-[#FFB800]" />
            <span className="font-bold text-lg">5.0</span>
            <span className="text-muted-foreground">de 127 reseñas verificadas</span>
          </div>
        </div>
      </div>
    </section>
  )
}
