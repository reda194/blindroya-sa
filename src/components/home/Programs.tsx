"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { BookOpen, Users, LayoutDashboard, CalendarDays, ArrowLeft } from "lucide-react"

const programs = [
  {
    title: "الاستشارات القانونية",
    description:
      "توفير الدعم والاستشارات القانونية لحماية حقوق المكفوفين والدفاع عن قضاياهم بالتعاون مع جهات متخصصة.",
    icon: LayoutDashboard,
    color: "text-primary",
    bg: "bg-primary-light",
  },
  {
    title: "التدريب والتوظيف",
    description:
      "تأهيل وتدريب المكفوفين لدخول سوق العمل وبناء شراكات مع القطاع الخاص لتوفير فرص وظيفية ملائمة.",
    icon: BookOpen,
    color: "text-secondary-dark",
    bg: "bg-secondary-light",
  },
  {
    title: "تطوير مهارات الحياة",
    description:
      "برامج متخصصة للتدريب على مهارات الحياة اليومية باستخدام العصا البيضاء والتقنيات المساعدة للمكفوفين.",
    icon: Users,
    color: "text-accent-dark",
    bg: "bg-accent/20",
  },
  {
    title: "الأنشطة والفعاليات",
    description:
      "تنظيم برامج تفاعلية وملتقيات تثقيفية تهدف إلى دمج المكفوفين وتمكينهم في المجتمع.",
    icon: CalendarDays,
    color: "text-neutral-dark",
    bg: "bg-neutral/20",
  },
]

export default function Programs() {
  return (
    <section id="programs" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10 mesh-bg" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="text-3xl font-bold text-dark md:text-5xl">
            خدمات وبرامج
            <span className="text-primary"> تمكينية</span>
          </h2>
          <p className="text-lg text-slate-600">
            برامج متكاملة تجمع بين التأهيل المهني والمتابعة المستمرة لتحقيق حياة كريمة ومستقلة للمستفيدين.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {programs.map((program, idx) => (
            <motion.article
              key={program.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.1, duration: 0.45 }}
              className="soft-card hover-lift group flex h-full flex-col rounded-2xl p-4 md:rounded-[1.75rem] md:p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl md:h-14 md:w-14 md:rounded-2xl ${program.bg}`}>
                  <program.icon className={`h-5 w-5 md:h-7 md:w-7 ${program.color}`} />
                </div>
                <span className="text-sm font-bold text-slate-400">0{idx + 1}</span>
              </div>

              <h3 className="mb-2 text-base font-bold leading-snug text-dark transition-colors group-hover:text-primary md:mb-3 md:text-xl">
                {program.title}
              </h3>

              <p className="mb-4 flex-grow text-xs leading-relaxed text-slate-600 md:mb-7 md:text-sm">{program.description}</p>

              <Link href="#contact" className="hidden items-center gap-2 text-sm font-bold text-primary sm:inline-flex">
                تفاصيل المسار
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
