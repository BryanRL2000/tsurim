"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { getBookings, updateBookingStatus, deleteBooking, createBooking, type Booking } from "@/lib/booking-utils"
import { tours } from "@/lib/tours-data"
import { useEffect, useState } from "react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { CalendarIcon, Phone, Mail, Users, Trash2, Check, X, LogOut, Plus, Filter, Search } from "lucide-react"
import { AdminLogin } from "@/components/admin-login"
import { useAuth } from "@/lib/auth-context"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function AdminPage() {
  const { isAuthenticated, logout } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [filter, setFilter] = useState<"all" | "pending" | "confirmed" | "cancelled">("all")
  const [tourFilter, setTourFilter] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddingBooking, setIsAddingBooking] = useState(false)
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    tourId: "",
    startDate: undefined as Date | undefined,
    guests: "1",
    status: "pending" as Booking["status"],
  })

  useEffect(() => {
    if (isAuthenticated) {
      loadBookings()
    }
  }, [isAuthenticated])

  const loadBookings = () => {
    setBookings(getBookings())
  }

  const handleStatusChange = (id: string, status: Booking["status"]) => {
    updateBookingStatus(id, status)
    loadBookings()
  }

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de eliminar esta reserva?")) {
      deleteBooking(id)
      loadBookings()
    }
  }

  const handleSubmitBooking = () => {
    if (!formData.name || !formData.phone || !formData.tourId || !formData.startDate) {
      alert("Por favor completa todos los campos obligatorios")
      return
    }

    createBooking({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      tourId: formData.tourId,
      startDate: formData.startDate,
      guests: Number.parseInt(formData.guests),
    })

    // Reset form
    setFormData({
      name: "",
      phone: "",
      email: "",
      tourId: "",
      startDate: undefined,
      guests: "1",
      status: "pending",
    })
    setIsAddingBooking(false)
    loadBookings()
  }

  if (!isAuthenticated) {
    return <AdminLogin />
  }

  const filteredBookings = bookings
    .filter((b) => filter === "all" || b.status === filter)
    .filter((b) => tourFilter === "all" || b.tourId === tourFilter)
    .filter(
      (b) =>
        searchTerm === "" ||
        b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.phone.includes(searchTerm) ||
        b.email?.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  }

  return (
    <div className="min-h-screen bg-[#F9F8F4] py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-4xl font-bold text-[#1E3F20] mb-2">Dashboard de Administración</h1>
            <p className="text-[#8B5E3C]">Gestiona las reservas de Tsuirim Travel</p>
          </div>
          <Button
            variant="outline"
            onClick={logout}
            className="border-[#1E3F20] text-[#1E3F20] hover:bg-[#1E3F20] hover:text-white bg-transparent"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Cerrar Sesión
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-[#1E3F20]/20 bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-[#8B5E3C]">Total Reservas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#1E3F20]">{stats.total}</div>
            </CardContent>
          </Card>
          <Card className="border-yellow-600/20 bg-yellow-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-yellow-800">Pendientes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pending}</div>
            </CardContent>
          </Card>
          <Card className="border-green-600/20 bg-green-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-green-800">Confirmadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.confirmed}</div>
            </CardContent>
          </Card>
          <Card className="border-red-600/20 bg-red-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-red-800">Canceladas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{stats.cancelled}</div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-6">
          <Dialog open={isAddingBooking} onOpenChange={setIsAddingBooking}>
            <DialogTrigger asChild>
              <Button className="bg-[#1E3F20] hover:bg-[#1E3F20]/90 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Nueva Reserva
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl text-[#1E3F20]">Registrar Nueva Reserva</DialogTitle>
                <DialogDescription>Completa los datos del cliente y el tour</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#1E3F20] font-semibold">
                    Nombre del Cliente *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nombre completo"
                    className="border-[#1E3F20]/30"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[#1E3F20] font-semibold">
                      Teléfono *
                    </Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="099 123 4567"
                      className="border-[#1E3F20]/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[#1E3F20] font-semibold">
                      Correo (opcional)
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="correo@ejemplo.com"
                      className="border-[#1E3F20]/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tour" className="text-[#1E3F20] font-semibold">
                    Tour Seleccionado *
                  </Label>
                  <Select
                    value={formData.tourId}
                    onValueChange={(value) => setFormData({ ...formData, tourId: value })}
                  >
                    <SelectTrigger className="border-[#1E3F20]/30">
                      <SelectValue placeholder="Selecciona un tour" />
                    </SelectTrigger>
                    <SelectContent>
                      {tours.map((tour) => (
                        <SelectItem key={tour.slug} value={tour.slug}>
                          {tour.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[#1E3F20] font-semibold">Fecha de Inicio *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal border-[#1E3F20]/30 bg-transparent"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.startDate ? format(formData.startDate, "PPP", { locale: es }) : "Seleccionar fecha"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={formData.startDate}
                          onSelect={(date) => setFormData({ ...formData, startDate: date })}
                          disabled={(date) => date < new Date()}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="guests" className="text-[#1E3F20] font-semibold">
                      Número de Personas *
                    </Label>
                    <Select
                      value={formData.guests}
                      onValueChange={(value) => setFormData({ ...formData, guests: value })}
                    >
                      <SelectTrigger className="border-[#1E3F20]/30">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? "persona" : "personas"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status" className="text-[#1E3F20] font-semibold">
                    Estado
                  </Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value as Booking["status"] })}
                  >
                    <SelectTrigger className="border-[#1E3F20]/30">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pendiente</SelectItem>
                      <SelectItem value="confirmed">Confirmado</SelectItem>
                      <SelectItem value="cancelled">Cancelado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsAddingBooking(false)}
                    className="flex-1 border-[#1E3F20]/30"
                  >
                    Cancelar
                  </Button>
                  <Button onClick={handleSubmitBooking} className="flex-1 bg-[#1E3F20] hover:bg-[#1E3F20]/90">
                    Guardar Reserva
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="mb-6 border-[#1E3F20]/20 bg-white">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#8B5E3C]" />
                  <Input
                    placeholder="Buscar por nombre, teléfono o email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-[#1E3F20]/30"
                  />
                </div>
              </div>

              <div className="flex gap-2 flex-wrap">
                <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
                  <SelectTrigger className="w-[150px] border-[#1E3F20]/30">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="pending">Pendientes</SelectItem>
                    <SelectItem value="confirmed">Confirmadas</SelectItem>
                    <SelectItem value="cancelled">Canceladas</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={tourFilter} onValueChange={setTourFilter}>
                  <SelectTrigger className="w-[200px] border-[#1E3F20]/30">
                    <SelectValue placeholder="Filtrar por tour" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los tours</SelectItem>
                    {tours.map((tour) => (
                      <SelectItem key={tour.slug} value={tour.slug}>
                        {tour.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {filteredBookings.length === 0 ? (
          <Card className="border-[#1E3F20]/20 bg-white">
            <CardContent className="py-12 text-center text-[#8B5E3C]">
              No hay reservas que coincidan con los filtros seleccionados
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const tour = tours.find((t) => t.slug === booking.tourId)
              return (
                <Card key={booking.id} className="border-[#1E3F20]/20 bg-white hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-serif font-semibold text-xl text-[#1E3F20]">{tour?.name}</h3>
                            <p className="text-sm text-[#8B5E3C]">ID: {booking.id}</p>
                          </div>
                          <Badge
                            className={
                              booking.status === "confirmed"
                                ? "bg-green-100 text-green-800 border-green-200"
                                : booking.status === "pending"
                                  ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                                  : "bg-red-100 text-red-800 border-red-200"
                            }
                          >
                            {booking.status === "pending"
                              ? "Pendiente"
                              : booking.status === "confirmed"
                                ? "Confirmada"
                                : "Cancelada"}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                          <div className="flex items-center gap-2 text-[#8B5E3C]">
                            <CalendarIcon className="h-4 w-4" />
                            <span>{format(booking.startDate, "PPP", { locale: es })}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[#8B5E3C]">
                            <Users className="h-4 w-4" />
                            <span>
                              {booking.guests} {booking.guests === 1 ? "persona" : "personas"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-[#8B5E3C]">
                            <Phone className="h-4 w-4" />
                            <span>{booking.phone}</span>
                          </div>
                          {booking.email && (
                            <div className="flex items-center gap-2 text-[#8B5E3C]">
                              <Mail className="h-4 w-4" />
                              <span>{booking.email}</span>
                            </div>
                          )}
                        </div>

                        <div className="text-sm">
                          <strong className="text-[#1E3F20]">Cliente:</strong>{" "}
                          <span className="text-[#8B5E3C]">{booking.name}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 lg:w-48">
                        {booking.status === "pending" && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => handleStatusChange(booking.id, "confirmed")}
                              className="bg-green-600 hover:bg-green-700 text-white"
                            >
                              <Check className="h-4 w-4 mr-1" />
                              Confirmar
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleStatusChange(booking.id, "cancelled")}
                              className="bg-red-600 hover:bg-red-700 text-white"
                            >
                              <X className="h-4 w-4 mr-1" />
                              Cancelar
                            </Button>
                          </>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(booking.id)}
                          className="border-red-300 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Eliminar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
