export function GallerySection() {
  const images = [
    "/amazon-rainforest-ecuador-wildlife.jpg",
    "/ecuadorian-jungle-waterfall.jpg",
    "/indigenous-shuar-culture-ecuador.jpg",
    "/kayaking-amazon-river-ecuador.jpg",
    "/macas-city-ecuador-cathedral.jpg",
    "/cave-exploration-ecuador-amazon.jpg",
  ]

  return (
    <section id="galeria" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold mb-2">NUESTRAS AVENTURAS</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">GALERÍA FOTOGRÁFICA</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <div key={idx} className="relative h-64 overflow-hidden rounded-lg group cursor-pointer">
              <img
                src={img || "/placeholder.svg"}
                alt={`Galería ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
