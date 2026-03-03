"use client"

import Image from "next/image"
import { useState } from "react"
import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

const logoPath = "/images/logos/vision_logo.png"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) {
      setMessage("يرجى إدخال بريد إلكتروني صحيح.")
      return
    }

    setMessage("تم استلام الاشتراك بنجاح، شكراً لاهتمامك.")
    setEmail("")
  }

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-primary/30 bg-[#112015] text-slate-200">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 14% 20%, rgba(46,139,62,.55), transparent 30%), radial-gradient(circle at 85% 8%, rgba(240,195,59,.28), transparent 26%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-16 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <Link
              href="/"
              className="relative block h-[78px] w-[206px] overflow-hidden rounded-2xl border border-white/18 bg-white p-1.5 shadow-[0_18px_26px_-20px_rgba(0,0,0,.55)]"
            >
              <Image src={logoPath} alt="شعار جمعية بشراكم" fill sizes="206px" className="object-contain object-right" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              أول جمعية أهلية متخصصة في الإعاقة البصرية بمنطقة المدينة المنورة، تُعنى بتقديم الدعم وتأهيل المكفوفين والمكفوفات.
            </p>
            <div className="flex gap-3">
              <Link href="#" aria-label="حساب منصة X" className="rounded-full bg-white/10 p-2.5 hover:bg-white hover:text-primary-dark">
                <Twitter className="h-4 w-4" />
              </Link>
              <Link href="#" aria-label="حساب فيسبوك" className="rounded-full bg-white/10 p-2.5 hover:bg-white hover:text-primary-dark">
                <Facebook className="h-4 w-4" />
              </Link>
              <Link href="#" aria-label="حساب إنستغرام" className="rounded-full bg-white/10 p-2.5 hover:bg-white hover:text-primary-dark">
                <Instagram className="h-4 w-4" />
              </Link>
              <Link href="#" aria-label="حساب يوتيوب" className="rounded-full bg-white/10 p-2.5 hover:bg-white hover:text-primary-dark">
                <Youtube className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold text-white">روابط سريعة</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="#top" className="text-slate-300 hover:text-white">الرئيسية</Link></li>
              <li><Link href="#about" className="text-slate-300 hover:text-white">عن الجمعية</Link></li>
              <li><Link href="#programs" className="text-slate-300 hover:text-white">البرامج</Link></li>
              <li><Link href="#media" className="text-slate-300 hover:text-white">المركز الإعلامي</Link></li>
              <li><Link href="#donate" className="text-slate-300 hover:text-white">فرص التبرع</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold text-white">تواصل معنا</h3>
            <ul className="space-y-3 text-right text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span>المملكة العربية السعودية، منطقة المدينة المنورة</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-secondary" />
                <a className="hover:text-white" href="tel:920000000" dir="ltr">920000000</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-secondary" />
                <a className="hover:text-white" href="mailto:info@bushrakm.org.sa">info@bushrakm.org.sa</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold text-white">النشرة البريدية</h3>
            <p className="mb-4 text-sm text-slate-300">اشترك ليصلك جديد برامجنا ومشاريعنا الخيرية.</p>
            <form className="space-y-3" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="البريد الإلكتروني"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-secondary"
              />
              <Button type="submit" className="h-11 w-full bg-secondary text-slate-900 hover:bg-secondary-light">
                اشترك الآن
              </Button>
            </form>
            {message && <p className="mt-3 text-xs text-secondary-light">{message}</p>}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 md:flex-row">
          <p>© {new Date().getFullYear()} جمعية المكفوفين الأهلية (رؤية). جميع الحقوق محفوظة.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white">سياسة الخصوصية</Link>
            <Link href="#" className="hover:text-white">الشروط والأحكام</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
