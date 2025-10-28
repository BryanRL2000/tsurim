"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, Trophy, Globe, Star, Leaf, Mountain, Users2 } from "lucide-react";
import Image from "next/image";

// Tarjeta reutilizable para categorías
const CategoryCard = ({
  href,
  icon: Icon,
  title,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
}) => (
  <Link href={href} aria-label={`Explorar tours de ${title}`} className="block">
    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center cursor-pointer border border-gray-100">
      <div className="mb-3 flex justify-center">
        <Icon className="w-10 h-10 text-accent" />
      </div>
      <h3 className="font-semibold text-gray-900 text-base">{title}</h3>
    </div>
  </Link>
);

// Estadística reutilizable
const StatItem = ({ icon: Icon, value, label }: { icon: React.ComponentType; value: string; label: string }) => (
  <div className="text-center text-white flex flex-col items-center gap-2">
    <Icon className="w-10 h-10" aria-hidden="true" />
    <div className="text-3xl font-bold">{value}</div>
    <div className="text-xs font-medium uppercase tracking-wide leading-tight text-center">
      {label.split(" ").map((word, i, arr) => (
        <span key={i}>
          {word}
          {i < arr.length - 1 && <br />}
        </span>
      ))}
    </div>
  </div>
);

export function HeroSection() {
  return (
    <section id="inicio" className="relative w-full">
      {/* 🔥 HERO PRINCIPAL: Título grande sobre imagen */}
      <div className="relative w-full h-[70vh] lg:h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/amazon-tourists-kayaking-adventure.jpg"
          alt="Grupo de turistas remando en kayaks por un río en la Amazonía ecuatoriana"
          fill
          className="object-cover z-0"
          priority
          sizes="(max-width: 1024px) 100vw, 100vw"
        />
        <div className="absolute inset-0 bg-black/50 z-10"></div>

        <div className="relative z-20 text-center text-white px-6 max-w-4xl">
          <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-wide uppercase">
            TSUIRIM VIAJES
          </h1>

          <p className="text-lg lg:text-xl mb-8 leading-relaxed max-w-3xl mx-auto">
            Involucramos a nuestros clientes en una experiencia inolvidable mediante la vivencia con la naturaleza y la aventura,
            creando conciencia para que contribuyan a minimizar los impactos negativos al medio ambiente de Morona Santiago.
          </p>

          <Link href="/tours" passHref>
            <Button
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold text-lg py-6 px-10 rounded-md transition-colors"
            >
              VER TOURS...
            </Button>
          </Link>
        </div>
      </div>

      {/* 🔥 SECCIÓN 1: Escoge tu tour favorito */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-serif text-accent text-xl mb-3">Es tiempo de conocer</p>

            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Escoge tu tour favorito
            </h2>

            <p className="text-gray-600 text-base lg:text-lg mb-10 leading-relaxed">
              Descubre un mundo de posibilidades con nuestra amplia selección de tours en la Amazonía ecuatoriana.
              Entra en un universo donde tus sueños viajeros toman vida: desde emocionantes aventuras en la naturaleza
              hasta exploraciones culturales en enclaves históricos.{" "}
              <span className="font-semibold text-primary">"Escoge Tu Tour Favorito"</span>, te invitamos a diseñar tu
              propia experiencia única.
            </p>

            {/* Tarjetas de categorías */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <CategoryCard href="/tours?categoria=aventura" icon={Mountain} title="Aventura" />
              <CategoryCard href="/tours?categoria=cultura" icon={Users2} title="Cultura Shuar" />
              <CategoryCard href="/tours?categoria=naturaleza" icon={Leaf} title="Naturaleza" />
            </div>

            {/* Botones CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/tours" className="flex-1 sm:flex-none" passHref>
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white text-base py-6 font-medium"
                >
                  Ver Todos los Tours →
                </Button>
              </Link>
              <Link href="/reservar" className="flex-1 sm:flex-none" passHref>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-white bg-transparent font-medium"
                >
                  Reservar Ahora
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 🔥 SECCIÓN 2: Barra de estadísticas */}
      <section className="bg-accent py-12">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="flex flex-col lg:flex-row justify-around items-center gap-8 lg:gap-16">
            <StatItem icon={Users} value="500+" label="Clientes Satisfechos" />
            <StatItem icon={Trophy} value="9+" label="Tours Disponibles" />
            <StatItem icon={Globe} value="150+" label="Viajes Organizados" />
            <StatItem icon={Star} value="5.0" label="Calificación Promedio" />
          </div>
        </div>
      </section>
    </section>
  );
}