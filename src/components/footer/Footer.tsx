import Image from "next/image"
import Link from "next/link"
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-[#B695C0] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo and Social Media */}
          <div className="space-y-4">
            <Image
              src="/gadi-footer.png"
              alt="Equipo GADI"
              width={200}
              height={125}
              className="brightness-0 invert h-auto"
            />
            <p className="text-sm">Seguinos en nuestras redes</p>
            <div className="flex gap-4">
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.instagram.com/equipogadi"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navegación</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/#hero"
                  className="text-sm hover:opacity-80 transition-opacity"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-sm hover:opacity-80 transition-opacity"
                >
                  Quienes somos
                </Link>
              </li>
              <li>
                <Link
                  href="/#space"
                  className="text-sm hover:opacity-80 transition-opacity"
                >
                  Nuestro espacio
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-sm hover:opacity-80 transition-opacity"
                >
                  Nuestros servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/integracion-escolar"
                  className="text-sm hover:opacity-80 transition-opacity"
                >
                  Integración escolar
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm hover:opacity-80 transition-opacity"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 shrink-0" />
                <a
                  href="tel:1123989221"
                  className="hover:opacity-80 transition-opacity"
                >
                  11 2398 9221
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 shrink-0" />
                <a
                  href="mailto:equipogadi@gmail.com"
                  className="hover:opacity-80 transition-opacity"
                >
                  equipogadi@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Av. de los Corrales 6835</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="font-semibold text-lg mb-4">¿Sos un profesional?</h3>

            <Link href="/contact">
              <Button
                variant="secondary"
                className="bg-white text-[#B695C0] hover:bg-white/90 rounded-lg"
              >
                Sumate a Gadi
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-center flex-col gap-2">
          <p className="text-center text-sm">
            © 2025 Equipo Gadi. Todos los derechos reservados.
          </p>

          <small>
            Desarrollado por{" "}
            <Link
              href="https://synera.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-white/80 underline"
            >
              Synera
            </Link>
          </small>
        </div>
      </div>
    </footer>
  )
}
