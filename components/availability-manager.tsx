"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { tours } from "@/lib/tours-data";
import { getAvailability, toggleDateAvailability } from "@/lib/booking-utils";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export function AvailabilityManager() {
  const [selectedTour, setSelectedTour] = useState(tours[0].slug);
  const [availability, setAvailability] = useState<{ tourId: string; blockedDates: Date[] }[]>([]);

  useEffect(() => {
    setAvailability(getAvailability());
  }, []);

  const tourData = tours.find(t => t.slug === selectedTour);
  const blockedDates = availability.find(a => a.tourId === selectedTour)?.blockedDates || [];

  const handleDateClick = (date: Date | undefined) => {
    if (!date) return;
    toggleDateAvailability(selectedTour, date);
    setAvailability(getAvailability()); // Recarga
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium text-[#1E3F20]">Seleccionar Tour</label>
        <Select value={selectedTour} onValueChange={setSelectedTour}>
          <SelectTrigger className="border-[#1E3F20]/30">
            <SelectValue>{tourData?.name}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {tours.map(tour => (
              <SelectItem key={tour.slug} value={tour.slug}>
                {tour.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="bg-[#F9F8F4] p-4 rounded-lg border border-[#1E3F20]/20">
        <p className="text-sm text-[#8B5E3C] mb-2">
          <strong>Fechas bloqueadas:</strong> {blockedDates.length}
        </p>
        <div className="flex flex-wrap gap-2">
          {blockedDates.slice(0, 5).map((date, i) => (
            <span key={i} className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
              {format(date, "dd/MM/yyyy", { locale: es })}
            </span>
          ))}
          {blockedDates.length > 5 && (
            <span className="text-xs text-[#8B5E3C]">+{blockedDates.length - 5} más</span>
          )}
        </div>
      </div>

      <div>
        <p className="text-sm text-[#8B5E3C] mb-2">Haz clic en una fecha para bloquear/desbloquear</p>
        <Calendar
          mode="single"
          onSelect={handleDateClick}
          modifiers={{ blocked: blockedDates }}
          modifiersStyles={{
            blocked: { backgroundColor: "#ef4444", color: "white" },
          }}
          className="rounded-md border border-[#1E3F20]/20"
        />
      </div>
    </div>
  );
}