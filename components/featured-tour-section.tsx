export function FeaturedTourSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
              Descubre la Bella Ciudad de Macas
            </h2>
            <p className="text-lg leading-relaxed text-foreground/80 mb-6">
              Sumérgete en la historia y la cultura de la ciudad en este recorrido único.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-4/3 rounded-lg overflow-hidden shadow-lg">
              <img src="/macas-city-ecuador-amazon-gateway-aerial-view.jpg" alt="Ciudad de Macas" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
