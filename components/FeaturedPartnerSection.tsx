import { Bed, MapPin, LinkIcon } from "lucide-react";

export function FeaturedPartnerSection() {
  return (
    <section id="alojamiento-recomendado" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6">
            Alojamiento Recomendado en Macas
          </h2>
          <p className="text-muted-foreground text-lg">
            Durante tus aventuras en la Amazonía ecuatoriana, te alojarás en un lugar con alma, historia y compromiso con la naturaleza.
          </p>
        </div>

        <div className="bg-card rounded-2xl shadow-lg overflow-hidden border border-border/30 max-w-5xl mx-auto">
          <div className="md:flex">
            <div className="md:w-1/2 p-8 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-accent mb-3">
                <Bed className="w-4 h-4" aria-hidden="true" />
                Hotel La Orquídea
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary mb-4">
                Confort, Naturaleza y Tradición en el Corazón de Macas
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Fundado en 1995 por una familia local apasionada por la Amazonía, este hotel combina hospitalidad cálida, sostenibilidad y una ubicación privilegiada con vistas al Volcán Sangay.
              </p>
              <p className="text-muted-foreground mb-6">
                Ideal para descansar después de tus excursiones: cuenta con piscina, jacuzzi, áreas verdes, parqueadero privado y opciones desde habitaciones hasta casas completas.
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                Macas, Morona Santiago, Ecuador
              </div>
              <a
                href="https://hotel-la-orquidea-macas.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-medium px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors w-fit mx-auto"
              >
                <LinkIcon className="w-4 h-4" aria-hidden="true" />
                Ver Hotel La Orquídea
              </a>
            </div>
            <div className="md:w-1/2 bg-gray-200">
              <img
                src="https://hotel-la-orquidea-macas.vercel.app/hotel_principal.jpeg"
                alt="Exterior del Hotel La Orquídea en Macas, con áreas verdes y vista al Volcán Sangay"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}