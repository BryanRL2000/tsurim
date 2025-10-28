import { Card, CardContent } from "@/components/ui/card"
import { Compass, Mountain, Heart, Search } from "lucide-react"

export function ActivitiesSection() {
  const activities = [
    {
      icon: Compass,
      title: "Aventura",
      description: "Experiencias emocionantes en la selva",
    },
    {
      icon: Mountain,
      title: "Senderismo",
      description: "Rutas naturales guiadas",
    },
    {
      icon: Heart,
      title: "Experiencia",
      description: "Vivencias auténticas",
    },
    {
      icon: Search,
      title: "Exploración",
      description: "Descubre lugares únicos",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold mb-2">ELIGE NUESTRAS ACTIVIDADES</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            ACTIVIDADES DE VIAJE GARANTIZADAS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity, idx) => (
            <Card key={idx} className="text-center hover:shadow-lg transition-shadow group">
              <CardContent className="p-8">
                <div className="bg-accent/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/30 transition-colors">
                  <activity.icon className="h-10 w-10 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-2">{activity.title}</h3>
                <p className="text-muted-foreground">{activity.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
