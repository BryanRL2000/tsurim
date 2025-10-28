"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import Image from "next/image";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      // Simulación de envío
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section
      id="suscribete"
      aria-labelledby="newsletter-title"
      className="relative py-20 overflow-hidden"
    >
      {/* Imagen de fondo */}
      <div className="absolute inset-0">
        <Image
          src="/amazon-rainforest-misty-morning.jpg"
          alt="Selva amazónica ecuatoriana"
          fill
          className="object-cover object-center"
          priority={false}
          aria-hidden="true"
        />
        {/* Overlay oscuro para mejorar legibilidad */}
        <div className="absolute inset-0 bg-primary/80"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          {/* Columna izquierda: Formulario */}
          <div className="lg:w-1/2 space-y-6">
            <h2
              id="newsletter-title"
              className="font-serif text-xl uppercase tracking-wide text-accent mb-2"
            >
              OFERTA DE VIAJE Y DESCUENTOS EXCLUSIVOS
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              ENTÉRATE DE TODAS LAS NOTICIAS
              <br />
              SUSCRIBIÉNDOTE A NUESTRO BOLETÍN
            </h3>

            <p className="text-yellow-200 text-lg mb-6">
              ¡Regístrate ahora para recibir ofertas especiales e información sobre los mejores paquetes turísticos,
              actualizaciones y descuentos!
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-4 max-w-xl mb-6"
              noValidate
            >
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="email"
                  placeholder="Ingresa tu correo"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  required
                  className="pl-12 bg-white/90 text-gray-800 border border-gray-300 focus:border-accent"
                  aria-invalid={status === "error"}
                  aria-describedby={status === "error" ? "email-error" : undefined}
                />
                {status === "error" && (
                  <p id="email-error" className="text-red-400 text-sm mt-1 text-left">
                    Por favor ingresa un correo válido.
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={status === "loading"}
                className="bg-accent hover:bg-accent/90 text-white font-bold whitespace-nowrap"
              >
                {status === "loading" ? "Enviando..." : "SUSCRIBIRME"}
              </Button>
            </form>

            {status === "success" && (
              <div className="mt-4 p-3 bg-accent/20 rounded-lg">
                <p className="text-white font-medium">
                  ¡Gracias! Revisa tu correo para confirmar tu suscripción.
                </p>
              </div>
            )}

            <p className="text-white/80 text-sm leading-relaxed">
              Suscríbete ahora a nuestro boletín de noticias y sé el primero en enterarte de todo lo que Tsuirim Travel tiene
              para ofrecer. ¡No te pierdas ni un solo detalle, suscríbete hoy mismo y prepárate para recibir emocionantes
              novedades directamente en tu bandeja de entrada!
            </p>
          </div>

          {/* Columna derecha: Estadísticas circulares */}
          <div className="lg:w-1/2 grid grid-cols-2 gap-6">
            <div className="flex flex-col items-center justify-center p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
              <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-3">
                <span className="text-2xl font-bold text-accent">98%</span>
              </div>
              <p className="text-center text-white font-medium">Clientes satisfechos</p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
              <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-3">
                <span className="text-2xl font-bold text-accent">97%</span>
              </div>
              <p className="text-center text-white font-medium">Mejor precio del mercado</p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
              <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-3">
                <span className="text-2xl font-bold text-accent">98%</span>
              </div>
              <p className="text-center text-white font-medium">Mejores destinos a explorar</p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
              <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-3">
                <span className="text-2xl font-bold text-accent">96%</span>
              </div>
              <p className="text-center text-white font-medium">Reseñas positivas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}