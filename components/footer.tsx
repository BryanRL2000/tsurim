"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Instagram,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Home,
  Mountain,
  Users,
  Leaf,
  MessageSquare,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const quickLinks = [
    { href: "/", label: "Inicio", icon: Home },
    { href: "/tours", label: "Nuestros Tours", icon: Mountain },
    { href: "/tours?categoria=cultura", label: "Convivencia Shuar", icon: Users },
    { href: "/tours?categoria=naturaleza", label: "Amazonía & Selva", icon: Leaf },
    { href: "/#galeria", label: "Galería", icon: Mountain },
    { href: "/reservar", label: "Reservar", icon: Phone },
    { href: "/#contacto", label: "Contáctanos", icon: MessageSquare },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      href: "https://www.facebook.com/tsuirimtravel  ",
      label: "Facebook",
      color: "hover:text-blue-400",
      bgColor: "hover:bg-blue-500/20",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/tsuirimtravel  ",
      label: "Instagram",
      color: "hover:text-pink-400",
      bgColor: "hover:bg-pink-500/20",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-black text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/amazon-rainforest-misty-morning.jpg"
          alt="Selva amazónica ecuatoriana"
          fill
          className="object-cover object-center opacity-60"
          quality={90}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/30 via-transparent to-green-900/40"></div>
      </div>

      {/* Content */}
      <div className="container px-4 md:px-6 py-16 md:py-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Column 1: About Tsuirim */}
          <div className="space-y-8">
            <div className="space-y-6">
              {/* Reemplazo del ícono y texto por el logo */}
              <div className="flex items-center space-x-4">
                <img 
                  src="/Tsuirim-Viajes-Logo.png" // ⚠️ Asegúrate de cambiar esta ruta a la ubicación real de tu imagen
                  alt="Logo Tsuirim Viajes" 
                  className="h-16 w-auto" // Ajusta el tamaño según necesites
                />
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <p className="text-white/90 leading-relaxed text-lg font-medium">
                  Agencia de turismo especializada en experiencias auténticas en la Amazonía ecuatoriana.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-bold text-amber-200 flex items-center gap-3">
                  <Globe className="h-6 w-6 text-amber-300" />
                  Síguenos
                </h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <Link
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center w-14 h-14 bg-white/15 backdrop-blur-md rounded-2xl transition-all duration-300 hover:bg-white/25 hover:shadow-2xl border border-white/20 ${social.color} ${social.bgColor} hover:scale-110`}
                      aria-label={social.label}
                    >
                      <social.icon className="h-7 w-7" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-white flex items-center gap-3">
              <ExternalLink className="h-8 w-8 text-white" />
              Enlaces Rápidos
            </h3>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <nav className="grid gap-4">
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center space-x-4 text-white/90 hover:text-white transition-all duration-300 group py-3 px-4 rounded-xl hover:bg-white/10 border border-transparent hover:border-white/20 hover:translate-x-2"
                  >
                    <div className="flex items-center justify-center w-8 h-8">
                      <link.icon className="h-6 w-6 text-white/80 group-hover:text-white transition-colors" />
                    </div>
                    <span className="font-medium text-lg">{link.label}</span>
                    <ExternalLink className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-all ml-auto" />
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Column 3: Contact & Map */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-white flex items-center gap-3">
              <MapPin className="h-8 w-8 text-white" />
              Contacto
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-5 bg-white/15 backdrop-blur-md rounded-2xl hover:bg-white/20 transition-all border border-white/20">
                <div className="flex items-center justify-center w-12 h-12 bg-green-500/20 rounded-xl">
                  <Phone className="h-6 w-6 text-green-300" />
                </div>
                <div>
                  <p className="font-bold text-white text-lg">Teléfono / WhatsApp</p>
                  <a
                    href="tel:0997372538"
                    className="text-green-200 text-lg hover:text-green-100 transition-colors block"
                  >
                    +593 99 737 2538
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-white/15 backdrop-blur-md rounded-2xl hover:bg-white/20 transition-all border border-white/20">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-500/20 rounded-xl">
                  <Mail className="h-6 w-6 text-blue-300" />
                </div>
                <div>
                  <p className="font-bold text-white text-lg">Email</p>
                  <a
                    href="mailto:leosalgado18@gmail.com"
                    className="text-blue-200 text-lg hover:text-blue-100 transition-colors block"
                  >
                    leosalgado18@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-white/15 backdrop-blur-md rounded-2xl hover:bg-white/20 transition-all border border-white/20">
                <div className="flex items-center justify-center w-12 h-12 bg-amber-500/20 rounded-xl">
                  <MapPin className="h-6 w-6 text-amber-300" />
                </div>
                <div>
                  <p className="font-bold text-white text-lg">Ubicación</p>
                  <p className="text-amber-200 text-lg">Macas, Morona Santiago</p>
                  <p className="text-amber-200">Ecuador</p>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="w-full h-64 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d996.64860350459!2d-78.11691063298275!3d-2.3034645097574393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d20f637a2d4e3d%3A0xe7ef1d2271fc3360!2sTsuirim%20Viajes!5e0!3m2!1ses-419!2sec!4v1761608781778!5m2!1ses-419!2sec"
                style={{ border: "0", width: "100%", height: "100%" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Tsuirim Viajes en Macas"
              ></iframe>
            </div>

            <Button
              asChild
              size="lg"
              className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white shadow-2xl text-lg py-6 rounded-2xl border border-amber-500/30"
            >
              <a
                href="  https://maps.app.goo.gl/your-link  " // ← Reemplaza con tu enlace corto si lo tienes
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3"
              >
                <MapPin className="h-6 w-6" />
                Ver en Google Maps
                <ExternalLink className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/20">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
              <p className="text-white/90 text-lg font-medium text-center lg:text-left">
                &copy; {currentYear} Tsuirim Travel. Todos los derechos reservados.
              </p>
              <p className="text-amber-200 text-lg font-medium flex items-center justify-center lg:justify-end gap-3">
                <span className="text-2xl">🌿</span>
                Turismo sostenible en la Amazonía ecuatoriana
                <span className="text-2xl">🦜</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}