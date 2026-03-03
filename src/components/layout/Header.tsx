"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X, Heart, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { name: "الرئيسية", href: "#top" },
  { name: "من نحن", href: "#about" },
  { name: "برامجنا", href: "#programs" },
  { name: "المركز الإعلامي", href: "#media" },
  { name: "تواصل معنا", href: "#contact" },
]

const logoPath = "/images/logos/vision_logo.png"

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18)

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-primary/15 bg-[#f7f8f3]/80 shadow-[0_8px_20px_-16px_rgba(31,95,43,.42)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative hidden h-[84px] items-center justify-center md:flex">
          <Link
            href="/"
            className={`absolute right-0 flex h-15 w-[190px] items-center overflow-hidden rounded-2xl px-2 transition-all ${
              isScrolled ? "border border-primary/12 bg-white/90" : "border border-white/55 bg-white/75"
            }`}
            aria-label="الانتقال إلى الصفحة الرئيسية"
          >
            <Image
              src={logoPath}
              alt="شعار جمعية رؤية"
              fill
              sizes="190px"
              className="object-contain object-right"
              priority
            />
          </Link>

          <nav className="flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[0.95rem] font-medium text-dark/85 transition-colors hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="absolute left-0 flex items-center gap-2.5">
            <a
              href="tel:920000000"
              className="inline-flex h-11 items-center gap-2 rounded-2xl border border-primary/18 bg-white/88 px-4 text-[0.92rem] font-semibold text-primary hover:border-primary/45"
              aria-label="الاتصال بالجمعية"
            >
              <Phone className="h-3.5 w-3.5" />
              920000000
            </a>
            <Button asChild className="h-11 gap-2 rounded-2xl px-6 text-[0.94rem] font-semibold">
              <Link href="#donate">
                <Heart className="h-4 w-4 fill-current" />
                تبرع الآن
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative flex h-[80px] items-center md:hidden">
          <Link
            href="/"
            className={`absolute right-0 flex h-14 w-[164px] items-center overflow-hidden rounded-2xl px-2 ${
              isScrolled ? "border border-primary/12 bg-white/90" : "border border-white/55 bg-white/75"
            }`}
            aria-label="الانتقال إلى الصفحة الرئيسية"
          >
            <Image
              src={logoPath}
              alt="شعار جمعية رؤية"
              fill
              sizes="164px"
              className="object-contain object-right"
            />
          </Link>

          <button
            className="absolute left-0 rounded-xl border border-primary/15 bg-white/88 p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="فتح وإغلاق القائمة"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-primary/10 bg-white/96 md:hidden">
          <div className="mx-auto max-w-7xl space-y-2 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block rounded-xl px-3 py-3 text-sm font-semibold text-dark hover:bg-primary-light/60"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <Button asChild className="h-11 w-full gap-2 text-sm font-semibold">
                <Link href="#donate" onClick={() => setIsMobileMenuOpen(false)}>
                  <Heart className="h-4 w-4 fill-current" />
                  تبرع الآن
                </Link>
              </Button>
              <a
                href="tel:920000000"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-primary/18 bg-white px-4 text-sm font-semibold text-primary"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Phone className="h-4 w-4" />
                920000000
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
