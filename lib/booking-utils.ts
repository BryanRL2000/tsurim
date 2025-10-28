export interface Booking {
  id: string
  tourId: string
  startDate: Date
  endDate?: Date
  phone: string
  name: string
  email?: string
  guests: number
  status: "pending" | "confirmed" | "cancelled"
  createdAt: Date
}

export interface TourAvailability {
  tourId: string
  availableDates: Date[]
  blockedDates: Date[]
}

// Simulated storage (in production, this would be a database)
const BOOKINGS_KEY = "tsuirim_bookings"
const AVAILABILITY_KEY = "tsuirim_availability"

export function getBookings(): Booking[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(BOOKINGS_KEY)
  if (!stored) return []
  return JSON.parse(stored, (key, value) => {
    if (key === "startDate" || key === "endDate" || key === "createdAt") {
      return value ? new Date(value) : undefined
    }
    return value
  })
}

export function saveBookings(bookings: Booking[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings))
}

export function createBooking(data: Omit<Booking, "id" | "status" | "createdAt">): Booking {
  const bookings = getBookings()
  const newBooking: Booking = {
    ...data,
    id: `BK-${Date.now()}`,
    status: "pending",
    createdAt: new Date(),
  }
  bookings.push(newBooking)
  saveBookings(bookings)
  return newBooking
}

export function updateBookingStatus(id: string, status: Booking["status"]) {
  const bookings = getBookings()
  const index = bookings.findIndex((b) => b.id === id)
  if (index !== -1) {
    bookings[index].status = status
    saveBookings(bookings)
  }
}

export function deleteBooking(id: string) {
  const bookings = getBookings()
  const filtered = bookings.filter((b) => b.id !== id)
  saveBookings(filtered)
}

// Availability management
export function getAvailability(): TourAvailability[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(AVAILABILITY_KEY)
  if (!stored) return initializeDefaultAvailability()
  return JSON.parse(stored, (key, value) => {
    if (key === "availableDates" || key === "blockedDates") {
      return value.map((d: string) => new Date(d))
    }
    return value
  })
}

export function saveAvailability(availability: TourAvailability[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(AVAILABILITY_KEY, JSON.stringify(availability))
}

function initializeDefaultAvailability(): TourAvailability[] {
  // Generate next 90 days as available by default
  const availability: TourAvailability[] = []
  const tourIds = [
    "maizal-encantado",
    "convivencia-familia-shuar",
    "rio-yuquipa",
    "cueva-tayos-pastaza",
    "city-linea",
    "ciudad-selva-rio",
    "cascadas",
    "selva",
    "cueva-tayos",
  ]

  tourIds.forEach((tourId) => {
    const dates: Date[] = []
    for (let i = 0; i < 90; i++) {
      const date = new Date()
      date.setDate(date.getDate() + i)
      date.setHours(0, 0, 0, 0)
      dates.push(date)
    }
    availability.push({
      tourId,
      availableDates: dates,
      blockedDates: [],
    })
  })

  saveAvailability(availability)
  return availability
}

export function getAvailableDates(tourId: string): Date[] {
  const availability = getAvailability()
  const tourAvailability = availability.find((a) => a.tourId === tourId)
  if (!tourAvailability) return []

  // Filter out blocked dates and past dates
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return tourAvailability.availableDates.filter((date) => {
    const isNotBlocked = !tourAvailability.blockedDates.some(
      (blocked) => blocked.toDateString() === date.toDateString(),
    )
    const isFuture = date >= today
    return isNotBlocked && isFuture
  })
}

export function toggleDateAvailability(tourId: string, date: Date) {
  const availability = getAvailability()
  const tourIndex = availability.findIndex((a) => a.tourId === tourId)

  if (tourIndex === -1) return

  const dateStr = date.toDateString()
  const blockedIndex = availability[tourIndex].blockedDates.findIndex((d) => d.toDateString() === dateStr)

  if (blockedIndex !== -1) {
    // Unblock the date
    availability[tourIndex].blockedDates.splice(blockedIndex, 1)
  } else {
    // Block the date
    availability[tourIndex].blockedDates.push(date)
  }

  saveAvailability(availability)
}
