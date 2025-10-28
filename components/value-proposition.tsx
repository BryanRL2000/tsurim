import { Shield, Heart, Leaf, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function ValueProposition() {
  const values = [
    {
      icon: Shield,
      title: "Seguridad Garantizada",
      description: "Guías certificados y equipos de primera calidad para tu tranquilidad en cada aventura",
    },
    {
      icon: Heart,
      title: "Experiencias Auténticas",
      description: "Conexión real con comunidades locales y la naturaleza amazónica en su estado más puro",
    },
    {
      icon: Leaf,
      title: "Turismo Sostenible",
      description: "Comprometidos con la conservación del medio ambiente y el desarrollo local responsable",
    },
    {
      icon: Users,
      title: "Grupos Pequeños",
      description: "Tours personalizados con grupos reducidos para una experiencia más íntima y enriquecedora",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent text-sm font-semibold mb-2 tracking-wider uppercase">Nuestros Valores</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">¿Por Qué Elegirnos?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Más que un tour, una experiencia transformadora en el corazón de la Amazonía ecuatoriana
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card
              key={index}
              className="border-2 hover:border-accent transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
