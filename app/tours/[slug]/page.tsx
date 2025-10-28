import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TourDetail } from "@/components/tour-detail"
import { tours } from "@/lib/tours-data"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return tours.map((tour) => ({
    slug: tour.slug,
  }))
}

export default function TourPage({ params }: { params: { slug: string } }) {
  const tour = tours.find((t) => t.slug === params.slug)

  if (!tour) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Header />
      <TourDetail tour={tour} />
      <Footer />
    </main>
  )
}
