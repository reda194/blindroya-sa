"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2, Heart } from "lucide-react"

const trustPoints = [
  "أكثر من 600 مستفيد",
  "برامج تأهيلية وتدريبية متخصصة",
  "استشارات ودعم للحياة اليومية",
]

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pb-36 pt-24 md:pt-28">
      <Image
        src="/images/hero_blind_support.png"
        alt="رؤية - جمعية المكفوفين الأهلية"
        fill
        priority
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f8fdf3]/95 via-[#fbfdf7]/88 to-[#fafcf6]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-primary-light/35 via-transparent to-secondary-light/36" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold text-primary-dark"
          >
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            أول جمعية متخصصة في الإعاقة البصرية بالمدينة المنورة
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-7 text-4xl font-bold leading-tight text-dark md:text-6xl"
          >
            نمكن المكفوفين
            <span className="mt-3 block bg-gradient-to-l from-primary-dark via-primary to-secondary-dark bg-clip-text text-transparent">
              ونسهّل حياتهم
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-slate-700 md:text-xl"
          >
            تهدف جمعية رؤية إلى تقديم خدمات الدعم والتأهيل للمكفوفين والمكفوفات في مختلف جوانب حياتهم، وتحسين جودة الحياة للأشخاص ذوي الإعاقة البصرية.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
              <Link href="#donate">
                <Heart className="h-5 w-5 fill-current" />
                ادعم برامجنا
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full gap-2 bg-white/80 sm:w-auto">
              <Link href="#about">
                تعرف على رسالتنا
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 grid gap-3 text-right sm:grid-cols-3"
          >
            {trustPoints.map((point) => (
              <div key={point} className="soft-card rounded-2xl px-4 py-3 text-sm font-bold text-dark">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" />
                  <span>{point}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
