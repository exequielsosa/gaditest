"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MapPin, Menu } from "lucide-react";
import { useState } from "react";
import { MailboxIcon, PhoneCallIcon } from "@phosphor-icons/react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/#about", label: "Quienes Somos" },
    { href: "/integracion-escolar", label: "Integración Escolar" },
    { href: "/#space", label: "Nuestro Espacio" },
    { href: "/#services", label: "Nuestros Servicios" },
  ];

  return (
    <nav className="bg-[#B695C0] px-6 py-3 fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto flex max-w-[1440px] items-center md:justify-evenly justify-between">
        {/* Logo */}
        <Link href="/" className="w-1/4 flex items-center justify-start">
          <Image
            src="/gadi-navbar.png"
            alt="Equipo GADI"
            width={120}
            height={75}
            className="h-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex md:w-full justify-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white transition-opacity hover:opacity-80"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Contact Button */}
        <div className="items-center gap-4 w-1/4 justify-end hidden md:flex">
          <Link href="/contact">
            <Button className="h-10 bg-[#E8D8C1] text-[#484138] hover:bg-[#E8D8C1]/90 rounded-lg text-sm px-4 font-medium gap-3 cursor-pointer">
              Profesionales
            </Button>
          </Link>

          <Link href="/contact">
            <Button className="h-10 rounded-lg bg-[#4dc247] text-sm px-8 text-white hover:bg-[#4dc247]/90 cursor-pointer">
              Hablemos
              <svg
                className="size-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                stroke="none"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
            >
              <Menu className="size-6" />
              <span className="sr-only">Abrir menú</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[320px] bg-white border-none p-0 flex flex-col"
          >
            <SheetHeader className="px-6 pt-6 pb-4 border-b bg-[#B695C0]">
              <SheetTitle className="text-left">
                <Image
                  src="/gadi-navbar.png"
                  alt="Equipo GADI"
                  width={140}
                  height={70}
                  className="h-auto w-[140px]"
                />
              </SheetTitle>
            </SheetHeader>

            <div className="flex-1 flex flex-col justify-between overflow-y-auto">
              {/* Navigation Links */}
              <nav className="flex flex-col py-4">
                {navLinks.map((link, index) => (
                  <div key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block px-6 py-4 text-[#B695C0] text-lg font-medium hover:bg-gray-50 transition-colors"
                    >
                      {link.label}
                    </Link>
                    {index < navLinks.length - 1 && (
                      <div className="mx-6 border-b border-gray-200" />
                    )}
                  </div>
                ))}
              </nav>

              {/* Contact Button */}
              <div className="px-6 py-4 flex justify-center flex-col gap-4">
                <Link href="https://wa.me/5491123989221">
                  <Button
                    variant="secondary"
                    className="w-full bg-[#4dc247] text-white hover:bg-[#4dc247]/90 rounded-xl text-base py-6 font-medium gap-3"
                  >
                    Hablemos
                    <svg
                      className="size-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </Button>
                </Link>

                <Link href="/contact">
                  <Button
                    variant="secondary"
                    className="w-full bg-[#E8D8C1] text-[#484138] hover:bg-[#E8D8C1]/90 rounded-xl text-base py-6 font-medium gap-3"
                  >
                    Profesionales
                  </Button>
                </Link>
              </div>

              {/* Contact Information Section */}
              <div className="border-t bg-gray-50 px-6 py-6">
                <h3 className="text-[#B695C0] font-semibold text-lg mb-4">
                  Contacto
                </h3>
                <div className="flex flex-col gap-3">
                  <a
                    href="tel:1123989221"
                    className="flex items-center gap-3 text-gray-700 hover:text-[#B695C0] transition-colors"
                  >
                    <PhoneCallIcon className="h-5 w-5 text-[#B695C0]" />
                    <span className="text-sm">11 2398 9221</span>
                  </a>
                  <a
                    href="mailto:equipogadi@gmail.com"
                    className="flex items-center gap-3 text-gray-700 hover:text-[#B695C0] transition-colors"
                  >
                    <MailboxIcon className="h-5 w-5 text-[#B695C0]" />
                    <span className="text-sm">equipogadi@gmail.com</span>
                  </a>
                  <div className="flex items-center gap-3 text-gray-700">
                    <MapPin className="h-5 w-5 text-[#B695C0]" />
                    <span className="text-sm">Av. de los Corrales 6835</span>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
