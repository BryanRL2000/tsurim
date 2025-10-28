"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Clock, Users, MapPin, Leaf } from "lucide-react";
import Link from "next/link";
import { tours } from "@/lib/tours-data";
import Image from "next/image";

// Define tipos explícitos
type Tour = (typeof tours)[0];

export function FeaturedToursHome() {
  // ✅ Agregamos "maizal-encantado" a los tours destacados
  const featuredTours: Tour[] = tours.filter((tour) =>
    [
      "cueva-tayos",
      "maizal-encantado", // ← ¡Agregado!
      "selva",
      "cascadas",
      "ciudad-selva-rio"
    ].includes(tour.slug),
  );

  return (
    <section
      id="tours-destacados"
      aria-labelledby="featured-tours-title"
      className="py-20 bg-background"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          {/* ✅ Corregido: font-serif en lugar de font-script */}
          <p className="font-serif text-accent text-2xl mb-2">Es tiempo de conocer</p>
          <h2 id="featured-tours-title" className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Escoge Tu Tour <span className="text-accent">Favorito</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Descubre un mundo de posibilidades con nuestra amplia selección de tours. Entra en un universo donde tus
            sueños viajeros toman vida: desde emocionantes aventuras en la naturaleza hasta exploraciones culturales en
            enclaves históricos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {featuredTours.map((tour) => (
            <Card
              key={tour.id}
              className="overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-border hover:border-accent/50 relative"
              aria-labelledby={`tour-title-${tour.id}`}
            >
              <div className="relative h-72">
                <Image
                  src={tour.image || "/placeholder.svg"}
                  alt={tour.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                {/* Overlay más suave y progresivo */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                
                {/* Badge de calificación mejorado */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full font-bold text-accent z-10 shadow-lg flex items-center gap-1 border border-accent/20">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                  <span>5.0</span>
                </div>

                {/* Información en la parte inferior con mejor legibilidad */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span className="text-sm font-medium">Macas, Morona Santiago</span>
                  </div>
                  <h3 id={`tour-title-${tour.id}`} className="font-serif text-2xl md:text-3xl font-bold mb-2 leading-tight">
                    {tour.name}
                  </h3>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" aria-hidden="true" />
                      <span>Mín. {tour.minPax} personas</span>
                    </div>
                    {tour.slug === "maizal-encantado" && (
                      <div className="flex items-center gap-1 bg-black/30 px-2 py-1 rounded">
                        <Leaf className="w-4 h-4" aria-hidden="true" />
                        <span>Místico</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4 leading-relaxed">{tour.shortDescription}</p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl md:text-3xl font-bold text-accent">
                      ${tour.price}
                      <span className="text-base text-muted-foreground font-normal ml-1">/ persona</span>
                    </div>
                  </div>
                </div>
                <Button asChild className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-5 text-base transition-transform hover:scale-[1.02]">
                  <Link href={`/tours/${tour.slug}`} aria-label={`Ver detalles del tour: ${tour.name}`}>
                    VER DETALLES DEL TOUR
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 text-base font-bold shadow-lg hover:shadow-xl transition-shadow">
            <Link href="/tours" aria-label="Ver todos los tours disponibles">
              VER TODOS LOS TOURS
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}