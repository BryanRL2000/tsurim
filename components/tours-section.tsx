import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

export function ToursSection() {
  const tours = [
    {
      name: "Tour Maizal Encantado",
      image: "/enchanted-corn-field-amazon-ecuador.jpg",
      price: 85,
      description: "Descubre los campos de maíz tradicionales y la agricultura ancestral",
    },
    {
      name: "Tour en la Amazonía en Convivencia con la Familia Shuar",
      image: "/shuar-indigenous-family-amazon-ecuador-cultural-ex.jpg",
      price: 140,
      description: "Vive una experiencia única con la comunidad Shuar",
    },
    {
      name: "Tour Río Yuquipa",
      image: "/yuquipa-river-amazon-ecuador-kayaking.jpg",
      price: 95,
      description: "Navega por las aguas cristalinas del río Yuquipa",
    },
    {
      name: "Tour Cueva de los Tayos (Pastaza)",
      image: "/tayos-cave-pastaza-ecuador-mysterious-cavern.jpg",
      price: 120,
      description: "Explora las misteriosas cuevas de los Tayos en Pastaza",
    },
    {
      name: "Tour City Línea",
      image: "/macas-city-ecuador-urban-amazon-tour.jpg",
      price: 65,
      description: "Recorre la ciudad y conoce su historia y cultura",
    },
    {
      name: "Tour de Ciudad, Selva y Río",
      image: "/ecuador-amazon-city-jungle-river-combined-tour.jpg",
      price: 180,
      description: "Experiencia completa: ciudad, selva y río en un solo tour",
    },
    {
      name: "Tour de Cascadas",
      image: "/amazon-waterfalls-ecuador-jungle-cascades.jpg",
      price: 110,
      description: "Visita las cascadas más impresionantes de la región",
    },
    {
      name: "Tour de Selva",
      image: "/amazon-rainforest-jungle-trek-ecuador-wildlife.jpg",
      price: 130,
      description: "Adéntrate en la selva amazónica y su biodiversidad",
    },
    {
      name: "Tour Cueva de los Tayos",
      image: "/tayos-cave-ecuador-amazon-exploration.jpg",
      price: 115,
      description: "Aventura espeleológica en las famosas cuevas de los Tayos",
    },
  ]

  return (
    <section id="tours" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">Paquetes Exclusivos</h2>
          <p className="text-xl text-foreground/70">Explora la Amazonía ecuatoriana</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {tours.map((tour, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={tour.image || "/placeholder.svg"}
                  alt={tour.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold text-primary mb-2">{tour.name}</h3>
                <p className="text-sm text-foreground/60 mb-4">{tour.description}</p>
                <div className="text-3xl font-bold text-secondary mb-2">${tour.price}.00</div>
                <p className="text-foreground/60">por persona</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  Conoce todos los detalles
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
