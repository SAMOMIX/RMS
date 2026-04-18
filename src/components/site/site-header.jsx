"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { RMSLogo } from "@/components/site/rms-branding";

const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/infos", label: "Infos" },
  { href: "/actus", label: "Actus" },
  { href: "/devis", label: "Devis" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader({ companyName }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-50 overflow-hidden border-b-2 border-black bg-[#5d82a7] py-2 text-center text-xs font-bold uppercase tracking-[0.35em] text-white">
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 10, ease: "linear", repeat: Infinity }}
          className="flex min-w-max gap-8 whitespace-nowrap pr-8"
        >
          {Array.from({ length: 24 }).map((_, index) => (
            <span key={index}>DEVIS GRATUIT</span>
          ))}
        </motion.div>
      </div>
      <header className="sticky top-8 z-40">
        <div className="section-shell pt-4">
          <div className="glass ring-line flex items-center justify-between px-4 py-3 sm:px-6">
            <a href="/" className="flex items-center">
              <RMSLogo className="h-auto w-[160px] sm:w-[190px]" priority />
              <span className="sr-only">{companyName}</span>
            </a>
            <nav className="hidden items-center gap-7 lg:flex">
              {navigation.map((item) => (
                <a key={item.href} href={item.href} className="text-sm text-black transition hover:scale-105 hover:text-[#5d82a7]">
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="hidden lg:block">
              <MagneticButton href="/devis" className="px-5 py-2.5 text-xs uppercase tracking-[0.2em]">
                Demander un devis
              </MagneticButton>
            </div>
            <button
              type="button"
              className="inline-flex border-2 border-black bg-white p-2 text-black lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-label="Ouvrir le menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-white px-4 pb-6 pt-24 lg:hidden"
          >
            <div className="mx-auto max-w-7xl">
              <div className="glass p-6">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <RMSLogo className="h-auto w-[170px]" />
                  <button
                    type="button"
                    className="border-2 border-black bg-white p-2 text-black"
                    onClick={() => setOpen(false)}
                    aria-label="Fermer le menu"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="flex flex-col gap-4">
                  {navigation.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="border-2 border-black px-4 py-3 text-sm text-black transition hover:bg-[#5d82a7] hover:text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                  <MagneticButton href="/devis">Demander un devis</MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
