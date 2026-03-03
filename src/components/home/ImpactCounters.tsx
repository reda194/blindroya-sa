"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Users, BookOpen, GraduationCap, Building2 } from "lucide-react"
import { useInView } from "react-intersection-observer"

const stats = [
  {
    id: 1,
    label: "ريال إجمالي المساعدات",
    value: 1098792,
    icon: Users,
    color: "text-primary",
    bg: "bg-primary-light",
  },
  {
    id: 2,
    label: "ريال (عملية)",
    value: 275776,
    icon: BookOpen,
    color: "text-secondary-dark",
    bg: "bg-secondary-light",
  },
  {
    id: 3,
    label: "مستفيد ومستفيدة",
    value: 632,
    icon: GraduationCap,
    color: "text-accent-dark",
    bg: "bg-accent/20",
  },
  {
    id: 4,
    label: "عمليات تدريب وتوظيف",
    value: 908,
    icon: Building2,
    color: "text-neutral",
    bg: "bg-neutral/20",
  },
]

function Counter({ value }: { value: number }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  useEffect(() => {
    if (!inView) return

    let frame = 0
    const totalFrames = 120

    const tick = () => {
      frame += 1
      const progress = frame / totalFrames
      const eased = 1 - (1 - progress) ** 3
      setCount(Math.floor(value * eased))

      if (frame < totalFrames) {
        requestAnimationFrame(tick)
      } else {
        setCount(value)
      }
    }

    requestAnimationFrame(tick)
  }, [inView, value])

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-dark md:text-5xl">
      {count.toLocaleString("ar-SA")}
    </span>
  )
}

export default function ImpactCounters() {
  return (
    <section className="relative z-20 -mt-20 bg-transparent pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="soft-card rounded-[2rem] p-8 md:p-12">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-dark md:text-4xl">
              أرقام تعكس <span className="text-primary">أثرنا المجتمعي</span>
            </h2>
            <p className="mt-3 text-slate-600">
              إنجازات موثقة تعكس حجم التمكين والدعم بفضل الله ثم مساهمات الداعمين.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 md:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="rounded-2xl border border-primary/8 bg-white/75 p-5 text-center"
              >
                <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${stat.bg}`}>
                  <stat.icon className={`h-7 w-7 ${stat.color}`} />
                </div>
                <Counter value={stat.value} />
                <p className="mt-2 text-sm font-bold text-slate-600 md:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
