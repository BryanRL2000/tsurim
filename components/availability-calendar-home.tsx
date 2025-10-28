"use client"

import { useState, useEffect } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getAvailableDates } from "@/lib/booking-utils"
import { CalendarIcon, CheckCircle2, XCircle } from "lucide-react"
import Link from "next/link"

const tours = [
  { id: "maizal-encantado", name: "Tour Maizal Encantado" },
  { id: "convivencia-familia-shuar", name: "Convivencia con la Familia Shuar" },
  { id: "rio-yuquipa", name: "Tour Río Yuquipa" },
  { id: "cueva-tayos-pastaza", name: "Cueva de los Tayos (Pastaza)" },
  { id: "city-linea", name: "Tour City Línea" },
  { id: "ciudad-selva-rio", name: "Tour de Ciudad, Selva y Río" },
  { id: "cascadas", name: "Tour de Cascadas" },
  { id: "selva", name: "Tour de Selva" },
  { id: "cueva-tayos", name: "Tour Cueva de los Tayos" },
]

export function AvailabilityCalendarHome() {
  const [selectedTour, setSelectedTour] = useState<string>(tours[0].id)
  const [availableDates, setAvailableDates] = useState<Date[]>([])
  const [selectedDate, setSelectedDate] = useState<Date | undefined>()

  useEffect(() => {
    const dates = getAvailableDates(selectedTour)
    setAvailableDates(dates)
    setSelectedDate(undefined)
  }, [selectedTour])

  const isDateAvailable = (date: Date) => {
    return availableDates.some((d) => d.toDateString() === date.toDateString())
  }

  const tourName = tours.find((t) => t.id === selectedTour)?.name || ""

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="font-script text-accent text-2xl mb-3">Planifica tu aventura</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Consulta Disponibilidad</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Selecciona un tour y verifica las fechas disponibles para tu próxima aventura en la Amazonía
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="p-6 lg:p-8 shadow-xl">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left Side - Tour Selection and Info */}
              <div>
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Selecciona un Tour</label>
                  <Select value={selectedTour} onValueChange={setSelectedTour}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {tours.map((tour) => (
                        <SelectItem key={tour.id} value={tour.id}>
                          {tour.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-primary/5 rounded-lg p-6 mb-6">
                  <div className="flex items-start gap-3 mb-4">
                    <CalendarIcon className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Tour Seleccionado</h3>
                      <p className="text-gray-700">{tourName}</p>
                    </div>
                  </div>

                  {selectedDate && (
                    <div className="mt-4 pt-4 border-t border-primary/20">
                      <p className="text-sm text-gray-600 mb-2">Fecha seleccionada:</p>
                      <p className="font-semibold text-lg text-primary">
                        {selectedDate.toLocaleDateString("es-EC", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">Fechas disponibles para reservar</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <XCircle className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700">Fechas no disponibles</span>
                  </div>
                </div>

                {selectedDate && isDateAvailable(selectedDate) && (
                  <Link href={`/reservar?tour=${selectedTour}&date=${selectedDate.toISOString()}`}>
                    <Button className="w-full mt-6 bg-accent hover:bg-accent/90 text-white py-6 text-lg">
                      Reservar para esta fecha →
                    </Button>
                  </Link>
                )}
              </div>

              {/* Right Side - Calendar */}
              <div className="flex items-center justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => !isDateAvailable(date)}
                  className="rounded-lg border shadow-sm"
                  modifiers={{
                    available: (date) => isDateAvailable(date),
                  }}
                  modifiersStyles={{
                    available: {
                      backgroundColor: "rgb(212 160 23 / 0.1)",
                      color: "rgb(212 160 23)",
                      fontWeight: "600",
                    },
                  }}
                />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
