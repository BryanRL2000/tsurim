"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Clock,
  Users,
  TrendingUp,
  Check,
  X,
  MapPin,
  Star,
  Backpack,
  Shield,
  Calendar,
  Award,
  Heart,
  Phone,
  Mail,
  MessageCircle,
  Camera,
  Info,
  ChevronLeft,
  ChevronRight,
  Leaf,
  Mountain,
  Compass,
} from "lucide-react"
import type { Tour } from "@/lib/tours-data"
import { useState } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Link from "next/link"

interface TourDetailProps {
  tour: Tour
}

export function TourDetail({ tour }: TourDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % tour.gallery.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + tour.gallery.length) % tour.gallery.length)
  }

  return (
    <div className="pt-32 pb-16">
      {/* Hero Section */}
      <div className="relative h-[75vh] mb-12 group">
        <img
          src={tour.gallery[selectedImage] || "/placeholder.svg"}
          alt={tour.name}
          className="w-full h-full object-cover transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

        {/* Carousel Controls */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all opacity-0 group-hover:opacity-100"
          aria-label="Imagen anterior"
        >
          <ChevronLeft className="h-8 w-8 text-white" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all opacity-0 group-hover:opacity-100"
          aria-label="Siguiente imagen"
        >
          <ChevronRight className="h-8 w-8 text-white" />
        </button>

        {/* Image Counter */}
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full text-white font-semibold">
          {selectedImage + 1} / {tour.gallery.length}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <div className="flex flex-wrap gap-3 mb-4">
              <Badge className="bg-accent text-primary px-4 py-2 text-sm font-semibold">{tour.difficulty}</Badge>
              <Badge className="bg-primary/90 text-white px-4 py-2 text-sm font-semibold">
                <Star className="h-4 w-4 mr-1 inline" />
                Tour Destacado
              </Badge>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 text-balance drop-shadow-2xl">
              {tour.name}
            </h1>
            <p className="text-white/95 text-xl md:text-2xl max-w-3xl leading-relaxed text-pretty drop-shadow-lg">
              {tour.shortDescription}
            </p>
            <div className="flex flex-wrap gap-6 mt-8 text-white">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock className="h-5 w-5" />
                <span className="font-semibold">{tour.duration}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Users className="h-5 w-5" />
                <span className="font-semibold">Mín. {tour.minPax} personas</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <MapPin className="h-5 w-5" />
                <span className="font-semibold">Macas, Ecuador</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-blue-200 hover:shadow-xl hover:scale-105 transition-all">
                <CardContent className="p-6 text-center">
                  <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-sm text-blue-600 font-semibold mb-1">Duración</div>
                  <div className="font-bold text-lg text-blue-900">{tour.duration}</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200 hover:shadow-xl hover:scale-105 transition-all">
                <CardContent className="p-6 text-center">
                  <div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="text-sm text-green-600 font-semibold mb-1">Grupo mín.</div>
                  <div className="font-bold text-lg text-green-900">{tour.minPax} pax</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50 border-orange-200 hover:shadow-xl hover:scale-105 transition-all">
                <CardContent className="p-6 text-center">
                  <div className="bg-orange-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Mountain className="h-8 w-8 text-orange-600" />
                  </div>
                  <div className="text-sm text-orange-600 font-semibold mb-1">Dificultad</div>
                  <div className="font-bold text-lg text-orange-900">{tour.difficulty}</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-purple-200 hover:shadow-xl hover:scale-105 transition-all">
                <CardContent className="p-6 text-center">
                  <div className="bg-purple-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Leaf className="h-8 w-8 text-purple-600" />
                  </div>
                  <div className="text-sm text-purple-600 font-semibold mb-1">Mejor época</div>
                  <div className="font-bold text-sm text-purple-900">{tour.bestTimeToVisit.split(" ")[0]}</div>
                </CardContent>
              </Card>
            </div>

            {/* Tour Description with Integrated Mini Gallery */}
            <Card className="border-2 border-primary/20 shadow-xl bg-gradient-to-br from-white to-primary/5">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b-2 border-primary/10">
                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <Info className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-4xl font-bold text-primary">Descripción del Tour</h2>
                    <p className="text-muted-foreground text-sm mt-1">Conoce todos los detalles de esta experiencia</p>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed text-lg mb-8 text-pretty">{tour.fullDescription}</p>

                {/* Mini Gallery - Integrated */}
                {tour.gallery.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-serif text-xl font-bold text-primary mb-4 flex items-center gap-2">
                      <Camera className="h-5 w-5" />
                      Momentos del recorrido
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {tour.gallery.slice(0, 6).map((img, idx) => (
                        <div
                          key={idx}
                          className="group relative aspect-square overflow-hidden rounded-xl border border-primary/10 cursor-pointer transition-all hover:scale-105 hover:shadow-lg"
                          onClick={() => setSelectedImage(idx)}
                        >
                          <img
                            src={img || "/placeholder.svg"}
                            alt={`${tour.name} - vista ${idx + 1}`}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <div className="bg-white/90 p-2 rounded-full">
                              <Camera className="h-5 w-5 text-accent" />
                            </div>
                          </div>
                        </div>
                      ))}
                      {tour.gallery.length > 6 && (
                        <div className="relative aspect-square rounded-xl border border-dashed border-primary/30 flex items-center justify-center text-muted-foreground text-sm">
                          +{tour.gallery.length - 6} más
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl border-2 border-accent/20 hover:border-accent hover:shadow-lg transition-all">
                    <div className="bg-accent/20 p-3 rounded-xl">
                      <Calendar className="h-7 w-7 text-accent" />
                    </div>
                    <div>
                      <div className="font-bold text-lg mb-2 text-primary">Mejor época para visitar</div>
                      <div className="text-muted-foreground font-medium">{tour.bestTimeToVisit}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl border-2 border-accent/20 hover:border-accent hover:shadow-lg transition-all">
                    <div className="bg-accent/20 p-3 rounded-xl">
                      <Award className="h-7 w-7 text-accent" />
                    </div>
                    <div>
                      <div className="font-bold text-lg mb-2 text-primary">Requisitos físicos</div>
                      <div className="text-muted-foreground font-medium">{tour.physicalRequirements}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Highlights */}
            <Card className="border-2 border-accent/30 shadow-xl bg-gradient-to-br from-white to-accent/5">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-accent p-3 rounded-full">
                    <Star className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="font-serif text-4xl font-bold text-primary">Puntos Destacados</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tour.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-4 p-4 bg-white rounded-xl border-2 border-accent/20 hover:border-accent hover:shadow-lg transition-all"
                    >
                      <div className="bg-accent/20 p-2.5 rounded-full flex-shrink-0">
                        <Check className="h-6 w-6 text-accent" />
                      </div>
                      <span className="font-semibold text-lg leading-relaxed">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Itinerary */}
            <Card className="border-2 border-accent/20 shadow-xl overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-accent/10">
                  <div className="bg-accent/10 p-4 rounded-2xl">
                    <Compass className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <h2 className="font-serif text-4xl font-bold text-primary">Itinerario Detallado</h2>
                    <p className="text-muted-foreground text-sm mt-1">Paso a paso de tu aventura</p>
                  </div>
                </div>
                <div className="space-y-8 relative">
                  <div className="absolute left-8 top-8 bottom-8 w-1 bg-gradient-to-b from-accent via-accent/50 to-accent/20" />

                  {tour.itinerary.map((day) => (
                    <div key={day.day} className="flex gap-6 relative">
                      <div className="flex-shrink-0 relative z-10">
                        <div className="bg-gradient-to-br from-accent to-accent/80 text-primary w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-2xl shadow-xl border-4 border-white">
                          {day.day}
                        </div>
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="bg-gradient-to-br from-accent/10 via-white to-accent/5 p-7 rounded-2xl border-2 border-accent/20 hover:border-accent hover:shadow-2xl transition-all">
                          <h3 className="font-bold text-2xl mb-4 text-primary flex items-center gap-2">
                            <span className="bg-accent/20 px-3 py-1 rounded-lg text-accent text-sm font-semibold">
                              Día {day.day}
                            </span>
                            {day.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed text-lg text-pretty">{day.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* What to Bring */}
            <Card className="border-2 border-accent/20 shadow-lg bg-gradient-to-br from-white to-accent/5">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-accent p-3 rounded-full">
                    <Backpack className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="font-serif text-4xl font-bold text-primary">Qué Llevar</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tour.whatToBring.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl border-2 border-accent/20 hover:border-accent hover:shadow-md transition-all"
                    >
                      <div className="bg-accent/20 p-2 rounded-full flex-shrink-0">
                        <Check className="h-5 w-5 text-accent" />
                      </div>
                      <span className="text-muted-foreground font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Includes / Not Includes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-2 border-green-500/30 shadow-lg bg-gradient-to-br from-green-50 to-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-green-500/20 p-3 rounded-full">
                      <Check className="h-7 w-7 text-green-600" />
                    </div>
                    <h3 className="font-bold text-2xl text-green-900">Incluye</h3>
                  </div>
                  <ul className="space-y-3">
                    {tour.includes.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-lg bg-white border border-green-200 hover:border-green-400 hover:shadow-md transition-all"
                      >
                        <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-500/30 shadow-lg bg-gradient-to-br from-red-50 to-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-red-500/20 p-3 rounded-full">
                      <X className="h-7 w-7 text-red-600" />
                    </div>
                    <h3 className="font-bold text-2xl text-red-900">No Incluye</h3>
                  </div>
                  <ul className="space-y-3">
                    {tour.notIncludes.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-lg bg-white border border-red-200 hover:border-red-400 hover:shadow-md transition-all"
                      >
                        <X className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Safety Info */}
            <Card className="border-2 border-blue-500/30 shadow-lg bg-gradient-to-br from-blue-50 to-white">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-blue-500/20 p-3 rounded-full">
                    <Shield className="h-8 w-8 text-blue-600" />
                  </div>
                  <h2 className="font-serif text-4xl font-bold text-blue-900">Información de Seguridad</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tour.safetyInfo.map((info, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-4 p-4 bg-white rounded-xl border-2 border-blue-200 hover:border-blue-400 hover:shadow-md transition-all"
                    >
                      <div className="bg-blue-500/20 p-2 rounded-full flex-shrink-0">
                        <Shield className="h-5 w-5 text-blue-600" />
                      </div>
                      <span className="text-muted-foreground font-medium">{info}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Testimonials */}
            <Card className="border-2 border-accent/30 shadow-2xl bg-gradient-to-br from-white via-accent/5 to-white overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-accent/10">
                  <div className="bg-accent p-4 rounded-2xl">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-4xl font-bold text-primary">Lo Que Dicen Nuestros Clientes</h2>
                    <p className="text-muted-foreground text-sm mt-1">Experiencias reales de viajeros como tú</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {tour.testimonials.map((testimonial, idx) => (
                    <div
                      key={idx}
                      className="p-7 bg-white rounded-2xl border-2 border-accent/20 hover:border-accent hover:shadow-2xl transition-all relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16" />
                      <div className="flex items-start justify-between mb-5 relative z-10">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center text-primary font-bold text-xl shadow-lg">
                            {testimonial.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-xl text-primary">{testimonial.name}</div>
                            <div className="text-sm text-muted-foreground font-medium">{testimonial.date}</div>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          {Array.from({ length: testimonial.rating }).map((_, i) => (
                            <Star key={i} className="h-6 w-6 fill-accent text-accent" />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground italic text-lg leading-relaxed relative z-10 text-pretty">
                        "{testimonial.comment}"
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card>
              <CardContent className="p-6">
                <h2 className="font-serif text-3xl font-bold mb-6">Preguntas Frecuentes</h2>
                <Accordion type="single" collapsible className="w-full">
                  {tour.faqs.map((faq, idx) => (
                    <AccordionItem key={idx} value={`item-${idx}`}>
                      <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-2 border-accent/30 shadow-2xl">
              <CardContent className="p-6">
                <div className="text-center mb-8 p-6 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl">
                  <div className="text-sm text-primary font-semibold mb-2">Precio por persona</div>
                  <div className="text-6xl font-bold text-accent mb-2">${tour.price}</div>
                  <div className="text-sm text-muted-foreground font-medium">Incluye todo lo especificado</div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-lg">
                    <Clock className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground">Duración</div>
                      <div className="font-bold">{tour.duration}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-lg">
                    <Users className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground">Grupo mínimo</div>
                      <div className="font-bold">{tour.minPax} personas</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground">Dificultad</div>
                      <div className="font-bold">{tour.difficulty}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-lg">
                    <MapPin className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-sm text-muted-foreground">Ubicación</div>
                      <div className="font-bold">Macas, Ecuador</div>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-3">
                  <Link href={`/reservar?tour=${tour.slug}`}>
                    <Button
                      className="w-full bg-accent hover:bg-accent/90 text-primary text-lg py-7 font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                      size="lg"
                    >
                      <Calendar className="mr-2 h-5 w-5" />
                      Reservar Ahora
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white text-lg py-7 font-bold transition-all bg-transparent hover:scale-105"
                    size="lg"
                    asChild
                  >
                    <a href="https://wa.me/593997372538" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Consultar por WhatsApp
                    </a>
                  </Button>
                </div>

                <div className="mt-6 p-5 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl border border-accent/20">
                  <p className="text-sm text-center text-muted-foreground mb-3">
                    <strong className="text-primary">¿Necesitas ayuda?</strong>
                  </p>
                  <div className="space-y-2">
                    <a
                      href="tel:0997372538"
                      className="flex items-center justify-center gap-2 text-accent font-semibold hover:underline"
                    >
                      <Phone className="h-4 w-4" />
                      099 737 2538
                    </a>
                    <a
                      href="mailto:leosalgado18@gmail.com"
                      className="flex items-center justify-center gap-2 text-accent font-semibold hover:underline text-sm"
                    >
                      <Mail className="h-4 w-4" />
                      leosalgado18@gmail.com
                    </a>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t-2 border-accent/20">
                  <div className="text-center text-sm text-muted-foreground mb-4 font-semibold">
                    Reserva con confianza
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-accent/5 rounded-xl">
                      <Shield className="h-8 w-8 text-accent mx-auto mb-2" />
                      <div className="text-xs font-semibold">Seguro incluido</div>
                    </div>
                    <div className="text-center p-3 bg-accent/5 rounded-xl">
                      <Award className="h-8 w-8 text-accent mx-auto mb-2" />
                      <div className="text-xs font-semibold">Guías certificados</div>
                    </div>
                    <div className="text-center p-3 bg-accent/5 rounded-xl">
                      <Heart className="h-8 w-8 text-accent mx-auto mb-2" />
                      <div className="text-xs font-semibold">100% satisfacción</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}