"use client";

import { Sparkles, Shield, DollarSign } from "lucide-react";

export function WhyChooseUsSection() {
  const reasons = [
    {
      icon: Sparkles,
      title: "Experiencias Exclusivas",
      description:
        "Más allá de lo convencional: contacto auténtico con la naturaleza y las comunidades Shuar de la Amazonía.",
    },
    {
      icon: Shield,
      title: "Compromiso Total con la Seguridad",
      description:
        "Guías certificados en primeros auxilios, supervivencia y conocedores de la selva. Tu bienestar es nuestra prioridad.",
    },
    {
      icon: DollarSign,
      title: "Precios Justos, Todo Incluido",
      description:
        "Alojamiento, transporte, alimentación y actividades incluidas. Sin costos ocultos, solo aventura real.",
    },
  ];

  return (
    <section
      id="compromisos"
      aria-labelledby="why-choose-us-title"
      className="py-20 bg-background relative overflow-hidden"
    >
      {/* Fondo sutil (opcional) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 to-accent/3 opacity-30"></div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-script text-accent text-xl mb-4">Nuestra promesa</p>
          <h2
            id="why-choose-us-title"
            className="font-serif text-3xl md:text-5xl font-bold text-primary leading-tight"
          >
            Descubre por qué Tsuirim Travel es tu mejor opción
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group bg-card p-8 rounded-2xl border border-border/30 hover:border-accent/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Icono destacado */}
              <div className="w-16 h-16 rounded-2xl bg-accent/15 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <reason.icon className="w-8 h-8 text-accent" aria-hidden="true" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-primary mb-4">{reason.title}</h3>
              <p className="text-foreground/80 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}