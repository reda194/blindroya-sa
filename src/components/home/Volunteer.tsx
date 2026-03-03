"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { BadgeCheck, Sparkles, UserCheck, HandHeart } from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = [
  {
    title: "مسارات تطوع واضحة",
    text: "خيارات مرنة للمعلمين والمساندين بحسب الوقت والمهارة.",
    icon: UserCheck,
  },
  {
    title: "إشراف مهني مباشر",
    text: "تهيئة وتوجيه مستمر لضمان جودة الأثر وجودة تجربتك.",
    icon: BadgeCheck,
  },
  {
    title: "أثر قابل للقياس",
    text: "تقارير متابعة دورية توضح الأثر الذي صنعته مساهمتك.",
    icon: HandHeart,
  },
]

export default function Volunteer() {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.8rem] border border-primary/15 bg-[#073d73] p-7 md:p-11 lg:p-14">
          <div className="absolute inset-0 bg-gradient-to-l from-[#2a8de8] via-[#1373d0] to-[#0a4b95]" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 25%, rgba(255,255,255,0.55), transparent 28%), radial-gradient(circle at 80% 90%, rgba(255,196,77,0.45), transparent 22%)",
            }}
          />

          <div className="relative z-10 grid gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-bold text-white">
                <Sparkles className="h-4 w-4 text-secondary-light" />
                فرص مشاركة فعّالة
              </span>

              <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                كن شريكًا في{" "}
                <span className="mx-2 text-secondary-light underline decoration-secondary/70 underline-offset-[10px]">
                  صناعة الأثر
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sky-50 md:text-2xl">
                سواءً كنت معلماً للقرآن أو متطوعاً بجهدك ووقتك، نوفر لك بيئة منظّمة تصنع أثرًا حقيقيًا في خدمة كتاب الله.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="h-14 rounded-2xl bg-white px-8 text-primary-dark hover:bg-slate-100">
                  <Link href="#contact">انضم كمعلم</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="h-14 rounded-2xl border-2 border-white/60 bg-transparent px-8 text-white hover:bg-white hover:text-primary-dark"
                >
                  <Link href="#donate">تطوع معنا</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/30 bg-white/15 p-5 backdrop-blur-md"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary-dark">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-sky-50/95">{item.text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
