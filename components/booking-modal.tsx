"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { tours } from "@/lib/tours-data"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Check, Clock, MapPin, Users } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { getAvailableDates, createBooking } from "@/lib/booking-utils"
import { BookingConfirmation } from "./booking-confirmation"

interface BookingModalProps {
  open: boolean
  onClose: () => void
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [selectedTour, setSelectedTour] = useState<string>("")
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [phone, setPhone] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [guests, setGuests] = useState("1")
  const [availableDates, setAvailableDates] = useState<Date[]>([])
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [bookingId, setBookingId] = useState("")

  useEffect(() => {
    if (selectedTour) {
      const dates = getAvailableDates(selectedTour)
      setAvailableDates(dates)
    }
  }, [selectedTour])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedTour || !startDate || !phone || !name) {
      alert("Por favor completa todos los campos requeridos")
      return
    }

    const booking = createBooking({
      tourId: selectedTour,
      startDate,
      endDate,
      phone,
      name,
      email,
      guests: Number.parseInt(guests),
    })

    setBookingId(booking.id)
    setShowConfirmation(true)
  }

  const handleCloseConfirmation = () => {
    setShowConfirmation(false)
    onClose()

    // Reset form
    setSelectedTour("")
    setStartDate(undefined)
    setEndDate(undefined)
    setPhone("")
    setName("")
    setEmail("")
    setGuests("1")
  }

  const selectedTourData = tours.find((t) => t.slug === selectedTour)

  if (showConfirmation && selectedTourData && startDate) {
    return (
      <BookingConfirmation
        open={showConfirmation}
        onClose={handleCloseConfirmation}
        bookingId={bookingId}
        tour={selectedTourData}
        startDate={startDate}
        endDate={endDate}
        guests={Number.parseInt(guests)}
        name={name}
        phone={phone}
        email={email}
      />
    )
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-serif text-primary">Reservar Tu Aventura</DialogTitle>
          <p className="text-muted-foreground">Completa el formulario y te contactaremos para confirmar tu reserva</p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="tour" className="text-lg font-semibold">
              Elegir Destino *
            </Label>
            <Select value={selectedTour} onValueChange={setSelectedTour}>
              <SelectTrigger className="h-14 text-lg border-2">
                <SelectValue placeholder="Selecciona un tour" />
              </SelectTrigger>
              <SelectContent>
                {tours.map((tour) => (
                  <SelectItem key={tour.slug} value={tour.slug} className="text-lg py-3">
                    <div className="flex items-center justify-between w-full">
                      <span>{tour.name}</span>
                      <span className="text-accent font-bold ml-4">${tour.price}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedTourData && (
            <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-6 rounded-xl border-2 border-accent/20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-accent/20 p-2 rounded-full">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Duración</div>
                    <div className="font-semibold">{selectedTourData.duration}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-accent/20 p-2 rounded-full">
                    <Users className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Mínimo</div>
                    <div className="font-semibold">{selectedTourData.minPax} personas</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-accent/20 p-2 rounded-full">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Dificultad</div>
                    <div className="font-semibold">{selectedTourData.difficulty}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Fecha de Inicio *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full justify-start text-left font-normal", !startDate && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(startDate, "PPP", { locale: es }) : "Selecciona una fecha"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    disabled={(date) => {
                      const today = new Date()
                      today.setHours(0, 0, 0, 0)
                      return date < today || !availableDates.some((d) => d.toDateString() === date.toDateString())
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>Fecha de Fin (opcional)</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full justify-start text-left font-normal", !endDate && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {endDate ? format(endDate, "PPP", { locale: es }) : "Selecciona una fecha"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    disabled={(date) => {
                      if (!startDate) return true
                      return date < startDate
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name" className="text-lg font-semibold">
              Nombre Completo *
            </Label>
            <Input
              id="name"
              placeholder="Tu nombre completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-12 text-lg border-2"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-lg font-semibold">
                Teléfono *
              </Label>
              <Input
                id="phone"
                placeholder="099 123 4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="h-12 text-lg border-2"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-lg font-semibold">
                Email (opcional)
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 text-lg border-2"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="guests" className="text-lg font-semibold">
              Número de Personas
            </Label>
            <Select value={guests} onValueChange={setGuests}>
              <SelectTrigger className="h-12 text-lg border-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <SelectItem key={num} value={num.toString()} className="text-lg">
                    {num} {num === 1 ? "persona" : "personas"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedTourData && (
            <div className="bg-gradient-to-br from-accent/20 to-accent/10 p-6 rounded-xl border-2 border-accent/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total estimado</p>
                  <p className="text-4xl font-bold text-accent">${selectedTourData.price * Number.parseInt(guests)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">
                    {guests} {Number.parseInt(guests) === 1 ? "persona" : "personas"} × ${selectedTourData.price}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">IVA incluido</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 h-14 text-lg border-2 bg-transparent"
            >
              Cancelar
            </Button>
            <Button type="submit" className="flex-1 h-14 text-lg bg-accent hover:bg-accent/90 text-primary font-bold">
              <Check className="mr-2 h-5 w-5" />
              Confirmar Reserva
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
