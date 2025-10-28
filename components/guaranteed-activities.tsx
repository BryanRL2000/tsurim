import { Mountain, Backpack, Flame, Signpost, Tent, Map } from "lucide-react"

export function GuaranteedActivities() {
  const activities = [
    { icon: Mountain, label: "Aventura", color: "text-accent" },
    { icon: Backpack, label: "Senderismo", color: "text-accent" },
    { icon: Flame, label: "Experiencia", color: "text-accent" },
    { icon: Signpost, label: "Destinos", color: "text-accent" },
    { icon: Tent, label: "Cámping", color: "text-accent" },
    { icon: Map, label: "Exploración", color: "text-accent" },
  ]

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent text-sm font-semibold mb-2 tracking-wider uppercase">Elige Nuestras Actividades</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Actividades de Viaje Garantizadas</h2>
          <div className="flex items-center justify-center gap-2 text-accent">
            <div className="w-2 h-2 rounded-full bg-accent"></div>
            <div className="w-2 h-2 rounded-full bg-accent"></div>
            <div className="w-2 h-2 rounded-full bg-accent"></div>
            <div className="w-2 h-2 rounded-full bg-accent"></div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-4 p-6 rounded-lg hover:bg-primary-foreground/10 transition-all duration-300 cursor-pointer group"
            >
              <div className="relative">
                <activity.icon className={`w-16 h-16 ${activity.color} group-hover:scale-110 transition-transform`} />
              </div>
              <span className="font-semibold text-lg text-center">{activity.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
