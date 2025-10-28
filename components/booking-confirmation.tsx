"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Check, Calendar, Clock, Users, MapPin, Phone, Mail, Download, Share2, MessageCircle } from "lucide-react"
import type { Tour } from "@/lib/tours-data"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface BookingConfirmationProps {
  open: boolean
  onClose: () => void
  bookingId: string
  tour: Tour
  startDate: Date
  endDate?: Date
  guests: number
  name: string
  phone: string
  email?: string
}

export function BookingConfirmation({
  open,
  onClose,
  bookingId,
  tour,
  startDate,
  endDate,
  guests,
  name,
  phone,
  email,
}: BookingConfirmationProps) {
  const totalPrice = tour.price * guests

  const handlePrint = () => {
    window.print()
  }

  const handleShare = () => {
    const text = `¡Reserva confirmada! 🎉\n\nTour: ${tour.name}\nFecha: ${format(startDate, "PPP", { locale: es })}\nPersonas: ${guests}\nTotal: $${totalPrice}\n\nID de Reserva: ${bookingId}`

    if (navigator.share) {
      navigator.share({
        title: "Confirmación de Reserva - Tsuirim Travel",
        text: text,
      })
    } else {
      navigator.clipboard.writeText(text)
      alert("Información copiada al portapapeles")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="space-y-6">
          {/* Success Header */}
          <div className="text-center py-6">
            <div className="bg-green-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="font-serif text-4xl font-bold text-primary mb-2">¡Reserva Confirmada!</h2>
            <p className="text-muted-foreground text-lg">
              Hemos recibido tu solicitud de reserva. Te contactaremos pronto para confirmar los detalles.
            </p>
          </div>

          {/* Booking Ticket */}
          <Card className="border-2 border-accent/30 shadow-xl bg-gradient-to-br from-white to-accent/5">
            <CardContent className="p-8">
              {/* Booking ID */}
              <div className="bg-accent/10 p-4 rounded-lg mb-6 text-center">
                <p className="text-sm text-muted-foreground mb-1">ID de Reserva</p>
                <p className="text-2xl font-bold text-accent font-mono">{bookingId}</p>
              </div>

              <Separator className="my-6" />

              {/* Tour Details */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-3xl font-bold text-primary mb-2">{tour.name}</h3>
                  <p className="text-muted-foreground">{tour.shortDescription}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-4 p-4 bg-accent/5 rounded-xl border border-accent/20">
                    <div className="bg-accent/20 p-3 rounded-full">
                      <Calendar className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Fecha de Inicio</p>
                      <p className="font-bold text-lg">{format(startDate, "PPP", { locale: es })}</p>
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
                      <Clock className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Duración</p>
                      <p className="font-bold text-lg">{tour.duration}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-accent/5 rounded-xl border border-accent/20">
                    <div className="bg-accent/20 p-3 rounded-full">
                      <Users className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Número de Personas</p>
                      <p className="font-bold text-lg">
                        {guests} {guests === 1 ? "persona" : "personas"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-accent/5 rounded-xl border border-accent/20">
                    <div className="bg-accent/20 p-3 rounded-full">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Ubicación</p>
                      <p className="font-bold text-lg">Macas, Ecuador</p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Customer Details */}
              <div>
                <h4 className="font-bold text-xl mb-4 text-primary">Información del Cliente</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <Users className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-sm text-muted-foreground">Nombre</p>
                      <p className="font-semibold">{name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <Phone className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-sm text-muted-foreground">Teléfono</p>
                      <p className="font-semibold">{phone}</p>
                    </div>
                  </div>
                  {email && (
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <Mail className="h-5 w-5 text-accent" />
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-semibold">{email}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <Separator className="my-6" />

              {/* Price Summary */}
              <div className="bg-gradient-to-br from-accent/20 to-accent/10 p-6 rounded-xl border-2 border-accent/30">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-muted-foreground">Precio por persona</span>
                  <span className="font-semibold">${tour.price}</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-muted-foreground">Número de personas</span>
                  <span className="font-semibold">× {guests}</span>
                </div>
                <Separator className="my-4" />
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">Total</span>
                  <span className="text-4xl font-bold text-accent">${totalPrice}</span>
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">IVA incluido</p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" onClick={handlePrint} className="h-14 text-lg border-2 bg-transparent">
              <Download className="mr-2 h-5 w-5" />
              Descargar
            </Button>
            <Button variant="outline" onClick={handleShare} className="h-14 text-lg border-2 bg-transparent">
              <Share2 className="mr-2 h-5 w-5" />
              Compartir
            </Button>
            <Button className="h-14 text-lg bg-green-600 hover:bg-green-700" asChild>
              <a
                href={`https://wa.me/593997372538?text=Hola, tengo una reserva con ID: ${bookingId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp
              </a>
            </Button>
          </div>

          {/* Next Steps */}
          <Card className="border-2 border-blue-500/30 bg-blue-50/50">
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
                    Recibirás información sobre el pago y preparativos del tour
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Button onClick={onClose} className="w-full h-14 text-lg bg-primary hover:bg-primary/90">
            Cerrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
