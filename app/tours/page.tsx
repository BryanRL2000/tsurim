import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ToursGrid } from "@/components/tours-grid"

export default function ToursPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-24 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-accent font-semibold mb-2">EXPLORA NUESTROS DESTINOS</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Todos Nuestros Tours</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Descubre la belleza natural y cultural de la Amazonía ecuatoriana con nuestros tours exclusivos
            </p>
          </div>
          <ToursGrid />
        </div>
      </div>
      <Footer />
    </main>
  )
}
