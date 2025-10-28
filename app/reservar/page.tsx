"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { tours } from "@/lib/tours-data"
import { Calendar } from "@/components/ui/calendar"
import {
  CalendarIcon,
  Check,
  Clock,
  MapPin,
  Users,
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Building2,
  CheckCircle2,
} from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { useState, useEffect } from "react"
import { getAvailableDates, createBooking } from "@/lib/booking-utils"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

export default function ReservarPage() {
  const searchParams = useSearchParams()
  const tourParam = searchParams.get("tour")
  const dateParam = searchParams.get("date")

  const [currentStep, setCurrentStep] = useState(1)
  const [selectedTour, setSelectedTour] = useState<string>(tourParam || "")
  const [startDate, setStartDate] = useState<Date | undefined>(dateParam ? new Date(dateParam) : undefined)
  const [endDate, setEndDate] = useState<Date>()
  const [phone, setPhone] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [guests, setGuests] = useState("1")
  const [availableDates, setAvailableDates] = useState<Date[]>([])
  const [paymentMethod, setPaymentMethod] = useState<"transfer" | "card">("transfer")
  const [bookingId, setBookingId] = useState("")
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (selectedTour) {
      const dates = getAvailableDates(selectedTour)
      setAvailableDates(dates)
    }
  }, [selectedTour])

  useEffect(() => {
    if (tourParam) {
      setSelectedTour(tourParam)
    }
    if (dateParam) {
      setStartDate(new Date(dateParam))
    }
  }, [tourParam, dateParam])

  const selectedTourData = tours.find((t) => t.slug === selectedTour)
  const totalPrice = selectedTourData ? selectedTourData.price * Number.parseInt(guests) : 0

  const canProceedStep1 = selectedTour && startDate
  const canProceedStep2 = name && phone
  const canProceedStep3 = paymentMethod

  const handleNextStep = () => {
    if (currentStep === 1 && canProceedStep1) {
      setCurrentStep(2)
    } else if (currentStep === 2 && canProceedStep2) {
      setCurrentStep(3)
    } else if (currentStep === 3 && canProceedStep3) {
      const booking = createBooking({
        tourId: selectedTour,
        startDate: startDate!,
        endDate,
        phone,
        name,
        email,
        guests: Number.parseInt(guests),
      })
      setBookingId(booking.id)
      setIsComplete(true)
      setCurrentStep(4)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  if (isComplete && currentStep === 4) {
    return (
      <div className="min-h-screen pt-32 pb-16 bg-gradient-to-br from-green-50 to-white">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Success Header */}
          <div className="text-center py-8">
            <div className="bg-green-500/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <CheckCircle2 className="h-14 w-14 text-green-600" />
            </div>
            <h1 className="font-serif text-5xl font-bold text-primary mb-4">¡Reserva Confirmada!</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hemos recibido tu solicitud de reserva. Te contactaremos pronto para confirmar los detalles.
            </p>
          </div>

          {/* Booking Ticket */}
          <Card className="border-2 border-accent/30 shadow-2xl bg-gradient-to-br from-white to-accent/5 mb-8">
            <CardContent className="p-8">
              {/* Booking ID */}
              <div className="bg-accent/10 p-6 rounded-xl mb-8 text-center border-2 border-accent/20">
                <p className="text-sm text-muted-foreground mb-2">ID de Reserva</p>
                <p className="text-3xl font-bold text-accent font-mono">{bookingId}</p>
                <p className="text-xs text-muted-foreground mt-2">Guarda este código para futuras consultas</p>
              </div>

              {/* Tour Details */}
              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="font-serif text-3xl font-bold text-primary mb-2">{selectedTourData?.name}</h3>
                  <p className="text-muted-foreground">{selectedTourData?.shortDescription}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-4 p-4 bg-accent/5 rounded-xl border border-accent/20">
                    <div className="bg-accent/20 p-3 rounded-full">
                      <CalendarIcon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Fecha de Inicio</p>
                      <p className="font-bold text-lg">{startDate && format(startDate, "PPP", { locale: es })}</p>
                      {endDate && (
                        <>
                          <p className="text-sm text-muted-foreground mt-2 mb-1">Fecha de Fin</p>
                          <p className="font-bold text-lg">{format(endDate, "PPP", { locale: es })}</p>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-accent/5 rounded-xl border border-accent/20">
                    <div className="bg-accent/20 p-3 rounded-full">
                      <Users className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Personas</p>
                      <p className="font-bold text-lg">
                        {guests} {Number.parseInt(guests) === 1 ? "persona" : "personas"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Info */}
              <div className="mb-8">
                <h4 className="font-bold text-xl mb-4 text-primary">Información del Cliente</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">Nombre</p>
                    <p className="font-semibold">{name}</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">Teléfono</p>
                    <p className="font-semibold">{phone}</p>
                  </div>
                  {email && (
                    <div className="p-3 bg-muted/50 rounded-lg md:col-span-2">
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-semibold">{email}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Method */}
              <div className="mb-8">
                <h4 className="font-bold text-xl mb-4 text-primary">Método de Pago Seleccionado</h4>
                <div className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl border-2 border-accent/20">
                  {paymentMethod === "transfer" ? (
                    <div className="flex items-center gap-4">
                      <div className="bg-accent/20 p-4 rounded-full">
                        <Building2 className="h-8 w-8 text-accent" />
                      </div>
                      <div>
                        <p className="font-bold text-lg">Transferencia Bancaria</p>
                        <p className="text-sm text-muted-foreground">Te enviaremos los datos bancarios por WhatsApp</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="bg-accent/20 p-4 rounded-full">
                        <CreditCard className="h-8 w-8 text-accent" />
                      </div>
                      <div>
                        <p className="font-bold text-lg">Tarjeta de Crédito/Débito</p>
                        <p className="text-sm text-muted-foreground">Te enviaremos el enlace de pago seguro</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Price Summary */}
              <div className="bg-gradient-to-br from-accent/20 to-accent/10 p-6 rounded-xl border-2 border-accent/30">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-muted-foreground">Precio por persona</span>
                  <span className="font-semibold">${selectedTourData?.price}</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-muted-foreground">Número de personas</span>
                  <span className="font-semibold">× {guests}</span>
                </div>
                <div className="border-t-2 border-accent/20 my-4" />
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">Total</span>
                  <span className="text-4xl font-bold text-accent">${totalPrice}</span>
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">IVA incluido</p>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="border-2 border-blue-500/30 bg-blue-50/50 mb-8">
            <CardContent className="p-6">
              <h4 className="font-bold text-xl mb-4 text-blue-900">Próximos Pasos</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="bg-blue-500/20 p-1 rounded-full mt-1">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-muted-foreground">Nuestro equipo revisará tu solicitud de reserva</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-500/20 p-1 rounded-full mt-1">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-muted-foreground">Te contactaremos al {phone} para confirmar los detalles</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-blue-500/20 p-1 rounded-full mt-1">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-muted-foreground">
                    Recibirás la información de pago según el método seleccionado
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button className="h-16 text-lg bg-green-600 hover:bg-green-700" asChild>
              <a
                href={`https://wa.me/593997372538?text=Hola, tengo una reserva con ID: ${bookingId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Check className="mr-2 h-6 w-6" />
                Contactar por WhatsApp
              </a>
            </Button>
            <Button variant="outline" className="h-16 text-lg border-2 bg-transparent" asChild>
              <Link href="/">Volver al Inicio</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-32 pb-16 bg-gradient-to-br from-accent/5 to-white">
      <div className="container mx-auto px-4">
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-accent mb-8 font-semibold">
          <ArrowLeft className="h-5 w-5" />
          Volver al inicio
        </Link>

        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-4">Reserva Tu Aventura</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Completa el proceso paso a paso para confirmar tu reserva
            </p>
          </div>

          <div className="mb-12">
            <div className="flex items-center justify-between max-w-3xl mx-auto">
              {[
                { num: 1, label: "Tour y Fechas" },
                { num: 2, label: "Información" },
                { num: 3, label: "Pago" },
                { num: 4, label: "Confirmación" },
              ].map((step, index) => (
                <div key={step.num} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                        currentStep >= step.num
                          ? "bg-accent text-primary border-2 border-accent"
                          : "bg-muted text-muted-foreground border-2 border-muted"
                      }`}
                    >
                      {currentStep > step.num ? <Check className="h-6 w-6" /> : step.num}
                    </div>
                    <p
                      className={`text-sm mt-2 font-semibold ${
                        currentStep >= step.num ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {step.label}
                    </p>
                  </div>
                  {index < 3 && (
                    <div
                      className={`h-1 flex-1 mx-2 transition-all ${currentStep > step.num ? "bg-accent" : "bg-muted"}`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form Area */}
            <div className="lg:col-span-2">
              <Card className="border-2 border-accent/20 shadow-xl">
                <CardContent className="p-8">
                  {currentStep === 1 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="font-serif text-3xl font-bold text-primary mb-6">Selecciona tu Tour y Fechas</h2>
                      </div>

                      {/* Tour Selector */}
                      <div className="space-y-3">
                        <Label htmlFor="tour" className="text-lg font-bold text-primary">
                          Elegir Destino *
                        </Label>
                        <Select value={selectedTour} onValueChange={setSelectedTour}>
                          <SelectTrigger className="h-16 text-lg border-2 border-accent/30">
                            <SelectValue placeholder="Selecciona un tour" />
                          </SelectTrigger>
                          <SelectContent>
                            {tours.map((tour) => (
                              <SelectItem key={tour.slug} value={tour.slug} className="text-lg py-4">
                                <div className="flex items-center justify-between w-full gap-4">
                                  <span className="font-semibold">{tour.name}</span>
                                  <span className="text-accent font-bold">${tour.price}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Tour Info */}
                      {selectedTourData && (
                        <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-6 rounded-xl border-2 border-accent/30">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="flex items-center gap-3">
                              <div className="bg-accent/30 p-3 rounded-full">
                                <Clock className="h-6 w-6 text-accent" />
                              </div>
                              <div>
                                <div className="text-xs text-muted-foreground">Duración</div>
                                <div className="font-bold text-lg">{selectedTourData.duration}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="bg-accent/30 p-3 rounded-full">
                                <Users className="h-6 w-6 text-accent" />
                              </div>
                              <div>
                                <div className="text-xs text-muted-foreground">Mínimo</div>
                                <div className="font-bold text-lg">{selectedTourData.minPax} personas</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="bg-accent/30 p-3 rounded-full">
                                <MapPin className="h-6 w-6 text-accent" />
                              </div>
                              <div>
                                <div className="text-xs text-muted-foreground">Dificultad</div>
                                <div className="font-bold text-lg">{selectedTourData.difficulty}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Date Selection */}
                      <div className="space-y-3">
                        <Label className="text-lg font-bold text-primary">Seleccionar Fechas *</Label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label className="text-sm font-semibold">Fecha de Inicio</Label>
                            <div className="border-2 border-accent/30 rounded-xl p-4 bg-white">
                              <Calendar
                                mode="single"
                                selected={startDate}
                                onSelect={setStartDate}
                                disabled={(date) => {
                                  const today = new Date()
                                  today.setHours(0, 0, 0, 0)
                                  return (
                                    date < today ||
                                    !availableDates.some((d) => d.toDateString() === date.toDateString())
                                  )
                                }}
                                className="rounded-md"
                              />
                            </div>
                            {startDate && (
                              <p className="text-sm text-accent font-semibold mt-2">
                                {format(startDate, "PPP", { locale: es })}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <Label className="text-sm font-semibold">Fecha de Fin (opcional)</Label>
                            <div className="border-2 border-accent/30 rounded-xl p-4 bg-white">
                              <Calendar
                                mode="single"
                                selected={endDate}
                                onSelect={setEndDate}
                                disabled={(date) => {
                                  if (!startDate) return true
                                  return date < startDate
                                }}
                                className="rounded-md"
                              />
                            </div>
                            {endDate && (
                              <p className="text-sm text-accent font-semibold mt-2">
                                {format(endDate, "PPP", { locale: es })}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Number of Guests */}
                      <div className="space-y-3">
                        <Label htmlFor="guests" className="text-lg font-bold text-primary">
                          Número de Personas *
                        </Label>
                        <Select value={guests} onValueChange={setGuests}>
                          <SelectTrigger className="h-14 text-lg border-2 border-accent/30">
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
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="font-serif text-3xl font-bold text-primary mb-6">Información Personal</h2>
                        <p className="text-muted-foreground">Ingresa tus datos para que podamos contactarte</p>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <Label htmlFor="name" className="text-lg font-bold text-primary mb-2 block">
                            Nombre Completo *
                          </Label>
                          <Input
                            id="name"
                            placeholder="Tu nombre completo"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="h-14 text-lg border-2 border-accent/30"
                          />
                        </div>

                        <div>
                          <Label htmlFor="phone" className="text-lg font-bold text-primary mb-2 block">
                            Teléfono *
                          </Label>
                          <Input
                            id="phone"
                            placeholder="099 123 4567"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            className="h-14 text-lg border-2 border-accent/30"
                          />
                          <p className="text-sm text-muted-foreground mt-2">
                            Te contactaremos por WhatsApp a este número
                          </p>
                        </div>

                        <div>
                          <Label htmlFor="email" className="text-lg font-bold text-primary mb-2 block">
                            Email (opcional)
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="tu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="h-14 text-lg border-2 border-accent/30"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="font-serif text-3xl font-bold text-primary mb-6">Método de Pago</h2>
                        <p className="text-muted-foreground">Selecciona cómo prefieres realizar el pago</p>
                      </div>

                      <RadioGroup
                        value={paymentMethod}
                        onValueChange={(value) => setPaymentMethod(value as "transfer" | "card")}
                      >
                        <div className="space-y-4">
                          {/* Bank Transfer Option */}
                          <div
                            className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                              paymentMethod === "transfer"
                                ? "border-accent bg-accent/10"
                                : "border-accent/20 hover:border-accent/40"
                            }`}
                            onClick={() => setPaymentMethod("transfer")}
                          >
                            <div className="flex items-start gap-4">
                              <RadioGroupItem value="transfer" id="transfer" className="mt-1" />
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                  <div className="bg-accent/20 p-3 rounded-full">
                                    <Building2 className="h-6 w-6 text-accent" />
                                  </div>
                                  <Label htmlFor="transfer" className="text-xl font-bold cursor-pointer">
                                    Transferencia Bancaria
                                  </Label>
                                </div>
                                <p className="text-muted-foreground mb-3">
                                  Realiza una transferencia directa a nuestra cuenta bancaria
                                </p>
                                <div className="bg-white/50 p-4 rounded-lg space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-green-600" />
                                    <span className="text-sm">Sin comisiones adicionales</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-green-600" />
                                    <span className="text-sm">Te enviaremos los datos bancarios por WhatsApp</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-green-600" />
                                    <span className="text-sm">Confirmación en 24 horas</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Credit Card Option */}
                          <div
                            className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                              paymentMethod === "card"
                                ? "border-accent bg-accent/10"
                                : "border-accent/20 hover:border-accent/40"
                            }`}
                            onClick={() => setPaymentMethod("card")}
                          >
                            <div className="flex items-start gap-4">
                              <RadioGroupItem value="card" id="card" className="mt-1" />
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                  <div className="bg-accent/20 p-3 rounded-full">
                                    <CreditCard className="h-6 w-6 text-accent" />
                                  </div>
                                  <Label htmlFor="card" className="text-xl font-bold cursor-pointer">
                                    Tarjeta de Crédito/Débito
                                  </Label>
                                </div>
                                <p className="text-muted-foreground mb-3">
                                  Paga de forma segura con tu tarjeta de crédito o débito
                                </p>
                                <div className="bg-white/50 p-4 rounded-lg space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-green-600" />
                                    <span className="text-sm">Pago seguro y encriptado</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-green-600" />
                                    <span className="text-sm">Te enviaremos el enlace de pago</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-green-600" />
                                    <span className="text-sm">Confirmación inmediata</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </RadioGroup>

                      <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                        <div className="flex gap-3">
                          <div className="text-blue-600 mt-1">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-bold text-blue-900 mb-2">Información Importante</h4>
                            <p className="text-sm text-blue-800">
                              Después de confirmar tu reserva, te contactaremos por WhatsApp para coordinar el pago y
                              enviarte toda la información necesaria para tu aventura.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4 mt-8">
                    {currentStep > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handlePrevStep}
                        className="flex-1 h-14 text-lg border-2 bg-transparent"
                      >
                        <ArrowLeft className="mr-2 h-5 w-5" />
                        Anterior
                      </Button>
                    )}
                    <Button
                      type="button"
                      onClick={handleNextStep}
                      disabled={
                        (currentStep === 1 && !canProceedStep1) ||
                        (currentStep === 2 && !canProceedStep2) ||
                        (currentStep === 3 && !canProceedStep3)
                      }
                      className="flex-1 h-14 text-lg bg-accent hover:bg-accent/90 text-primary font-bold"
                    >
                      {currentStep === 3 ? (
                        <>
                          <Check className="mr-2 h-5 w-5" />
                          Confirmar Reserva
                        </>
                      ) : (
                        <>
                          Siguiente
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 border-2 border-accent/30 shadow-xl">
                <CardContent className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-primary mb-6">Resumen</h3>

                  {selectedTourData ? (
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Tour seleccionado</p>
                        <p className="font-bold text-lg">{selectedTourData.name}</p>
                      </div>

                      {startDate && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Fecha de inicio</p>
                          <p className="font-bold">{format(startDate, "PPP", { locale: es })}</p>
                        </div>
                      )}

                      {endDate && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Fecha de fin</p>
                          <p className="font-bold">{format(endDate, "PPP", { locale: es })}</p>
                        </div>
                      )}

                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Número de personas</p>
                        <p className="font-bold">
                          {guests} {Number.parseInt(guests) === 1 ? "persona" : "personas"}
                        </p>
                      </div>

                      {currentStep >= 2 && name && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Nombre</p>
                          <p className="font-bold">{name}</p>
                        </div>
                      )}

                      {currentStep >= 3 && paymentMethod && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Método de pago</p>
                          <p className="font-bold">
                            {paymentMethod === "transfer" ? "Transferencia Bancaria" : "Tarjeta de Crédito"}
                          </p>
                        </div>
                      )}

                      <div className="pt-6 border-t-2 border-accent/20">
                        <div className="bg-gradient-to-br from-accent/20 to-accent/10 p-6 rounded-xl">
                          <p className="text-sm text-muted-foreground mb-2">Total estimado</p>
                          <p className="text-4xl font-bold text-accent mb-1">${totalPrice}</p>
                          <p className="text-xs text-muted-foreground">
                            {guests} × ${selectedTourData.price} (IVA incluido)
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <CalendarIcon className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                      <p className="text-muted-foreground">Selecciona un tour para ver el resumen</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
