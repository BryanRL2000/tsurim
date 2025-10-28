import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users } from "lucide-react"
import Link from "next/link"
import { tours } from "@/lib/tours-data"

export function ToursGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tours.map((tour) => (
        <Card key={tour.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
          <div className="relative h-56 overflow-hidden">
            <img
              src={tour.image || "/placeholder.svg"}
              alt={tour.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <Badge className="absolute top-4 right-4 bg-accent text-primary">{tour.difficulty}</Badge>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h3 className="font-serif text-xl font-bold">{tour.name}</h3>
            </div>
          </div>
          <CardContent className="p-6">
            <p className="text-muted-foreground mb-4 line-clamp-2">{tour.shortDescription}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{tour.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>Mínimo {tour.minPax} personas</span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-2xl font-bold text-accent">${tour.price}</div>
                <div className="text-xs text-muted-foreground">por persona</div>
              </div>
            </div>

            <Button asChild className="w-full bg-primary hover:bg-primary/90">
              <Link href={`/tours/${tour.slug}`}>Ver Detalles</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
