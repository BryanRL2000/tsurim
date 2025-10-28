import { Leaf, Users, Award } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Leaf,
      title: "Sostenibilidad",
      description: "Conservamos el medio ambiente",
    },
    {
      icon: Users,
      title: "Comunidad",
      description: "Mejoramos la calidad de vida local",
    },
    {
      icon: Award,
      title: "Calidad",
      description: "Máxima satisfacción de turistas",
    },
  ]

  return (
    <section id="sobre-nosotros" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">Naturaleza, Viajes y Aventura</h2>
          <p className="text-lg leading-relaxed text-foreground/80">
            Somos la mejor experiencia de Turismo sostenible en Morona Santiago conservando el medio ambiente, mejorando
            la calidad de vida de los actores y obteniendo la mayor satisfacción de turistas
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary mb-2">{feature.title}</h3>
              <p className="text-foreground/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
