"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, Facebook, Instagram, MapPin, ChevronDown } from "lucide-react";
import Link from "next/link";

// Lista de tours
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
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isToursDropdownOpen, setIsToursDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cerrar dropdown al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsToursDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ⚠️ Quitamos el efecto de scroll para el fondo del header
  // Queremos que siempre tenga fondo verde oscuro para combinar con la selva
  const textColor = "text-white"; // Siempre texto blanco para contraste

  return (
    <>
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2 text-sm">
        <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <a href="tel:+593997372538" className="flex items-center gap-1 hover:text-accent transition-colors">
              <Phone className="h-3 w-3" />
              <span>099 737 2538</span>
            </a>
            <a href="mailto:leosalgado18@gmail.com" className="flex items-center gap-1 hover:text-accent transition-colors">
              <Mail className="h-3 w-3" />
              <span>leosalgado18@gmail.com</span>
            </a>
            <a
              href="https://maps.google.com/?q=Don+Bosco+y+Sucre,+Macas,+Ecuador"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-accent transition-colors"
            >
              <MapPin className="h-3 w-3" />
              <span className="hidden sm:inline">Macas, Morona Santiago</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs hidden md:inline">MACAS – MORONA SANTIAGO - AMAZONIA – ECUADOR</span>
            <div className="flex items-center gap-2">
              <a href="https://www.facebook.com/tsuirimtravel" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://www.instagram.com/tsuirimtravel" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main header - SIEMPRE con fondo verde oscuro translúcido para combinar con la selva */}
      <header
        className={`fixed top-10 left-0 right-0 z-50 transition-all duration-300 bg-green-900/80 backdrop-blur-sm shadow-md`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2">
              <img 
                src="/Tsuirim-Viajes-Logo.png"
                alt="Logo Tsuirim Viajes" 
                className="h-12 w-auto"
              />
            </Link>

            {/* Desktop menu */}
            <nav className="hidden md:flex items-center gap-4">
              <Link
                href="/"
                className={`${textColor} hover:text-white hover:bg-green-800/30 px-3 py-2 rounded-md transition-colors font-medium`}
              >
                Inicio
              </Link>

              {/* Dropdown de Tours */}
              <div className="relative" ref={dropdownRef}>
                <button
                  className={`flex items-center gap-1 font-medium ${textColor} hover:text-white hover:bg-green-800/30 px-3 py-2 rounded-md transition-colors`}
                  onClick={() => setIsToursDropdownOpen(!isToursDropdownOpen)}
                  aria-haspopup="true"
                  aria-expanded={isToursDropdownOpen}
                >
                  Tours
                  <ChevronDown className="h-4 w-4" />
                </button>

                {isToursDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-64 bg-green-700 border border-green-600 rounded-lg shadow-lg z-50">
                    <ul className="py-2 max-h-96 overflow-y-auto">
                      {tours.map((tour) => (
                        <li key={tour.id}>
                          <Link
                            href={`/tours/${tour.id}`}
                            className="block px-4 py-2 text-white hover:bg-green-600 transition-colors"
                            onClick={() => setIsToursDropdownOpen(false)}
                          >
                            {tour.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <Link
                href="/#galeria"
                className={`${textColor} hover:text-white hover:bg-green-800/30 px-3 py-2 rounded-md transition-colors font-medium`}
              >
                Galería
              </Link>

              <Link
                href="/#contacto"
                className={`${textColor} hover:text-white hover:bg-green-800/30 px-3 py-2 rounded-md transition-colors font-medium`}
              >
                Contáctanos
              </Link>

              <Button asChild className="bg-accent hover:bg-accent/90">
                <Link href="/reservar">Hacer Reserva</Link>
              </Button>
            </nav>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className={`md:hidden ${textColor}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <nav className="md:hidden pb-6 bg-green-900/80 backdrop-blur-sm rounded-lg p-4 mt-2">
              <Link
                href="/"
                className="block text-white hover:text-accent transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Inicio
              </Link>

              <div className="py-2">
                <button
                  className="flex w-full items-center justify-between text-white font-medium py-2"
                  onClick={() => setIsToursDropdownOpen(!isToursDropdownOpen)}
                >
                  Tours
                  <ChevronDown className={`h-4 w-4 transition-transform ${isToursDropdownOpen ? "rotate-180" : ""}`} />
                </button>
                {isToursDropdownOpen && (
                  <ul className="mt-2 space-y-1 pl-4">
                    {tours.map((tour) => (
                      <li key={tour.id}>
                        <Link
                          href={`/tours/${tour.id}`}
                          className="block text-white hover:text-accent py-1"
                          onClick={() => {
                            setIsToursDropdownOpen(false);
                            setIsMenuOpen(false);
                          }}
                        >
                          {tour.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <Link
                href="/#galeria"
                className="block text-white hover:text-accent transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Galería
              </Link>

              <Link
                href="/#contacto"
                className="block text-white hover:text-accent transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contáctanos
              </Link>

              <Button asChild className="w-full bg-accent hover:bg-accent/90 mt-4">
                <Link href="/reservar" onClick={() => setIsMenuOpen(false)}>
                  Hacer Reserva
                </Link>
              </Button>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}