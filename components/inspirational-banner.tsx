export function InspirationalBanner() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/amazon-rainforest-misty-morning.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-primary/80"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground">
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight">
            "La Amazonía No Es Solo Un Lugar, Es Una Experiencia Que Transforma Tu Alma"
          </h2>
          <p className="text-xl md:text-2xl opacity-90 mb-8">
            Descubre la magia de la selva tropical más biodiversa del planeta
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/tours"
              className="inline-block bg-accent hover:bg-accent/90 text-primary font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105"
            >
              Explora Nuestros Tours
            </a>
            <a
              href="tel:0997372538"
              className="inline-block bg-transparent border-2 border-primary-foreground hover:bg-primary-foreground/10 text-primary-foreground font-semibold px-8 py-4 rounded-lg transition-all duration-300"
            >
              Contáctanos Ahora
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
