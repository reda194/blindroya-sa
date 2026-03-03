"use client"

import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "كفالة تدريب مكفوف",
    description: "ساهم في تكلفة برنامج تدريبي يمنح الشاب المكفوف مهارات تساعده على دخول سوق العمل والثقة بالنفس.",
    target: 50000,
    raised: 35000,
    image: "/images/roya/10.jpg",
    color: "primary",
  },
  {
    id: 2,
    title: "توفير أجهزة تعويضية",
    description: "رعاية لتوفير أدوات وأجهزة تعويضية وتقنيات ذكية تمكن المكفوفين من الاستقلالية في حياتهم اليومية.",
    target: 36000,
    raised: 28800,
    image: "/images/roya/11.webp",
    color: "secondary",
  },
  {
    id: 3,
    title: "الوقف الخيري لخدمة المكفوفين",
    description: "عائد الوقف يُصرف على برامج ومناشط الجمعية لتعزيز الاستدامة المالية واستمرار العطاء.",
    target: 1000000,
    raised: 120000,
    image: "/images/roya/img3.jpg",
    color: "accent",
  },
  {
    id: 4,
    title: "رعاية الطلاب الموهوبين والمتميزين بالمدرسة العادية",
    description: "كفالة لدعم ومساندة أبنائنا الطلاب من ذوي الإعاقة البصرية الموهوبين في دراستهم العادية.",
    target: 25000,
    raised: 18000,
    image: "/images/roya/img4.jpg",
    color: "primary",
  },
  {
    id: 5,
    title: "الدعم القانوني للمكفوفين",
    description: "دعم برامج تقديم الاستشارات القانونية وحماية حقوق الأشخاص ذوي الإعاقة البصرية في جميع الميادين.",
    target: 40000,
    raised: 15000,
    image: "/images/roya/img5.jpg",
    color: "secondary",
  },
  {
    id: 6,
    title: "برامج الاستقلالية الشخصية",
    description: "حقائب تدريبية متخصصة تركز على تنمية الاستقلالية الذاتية والاعتماد على النفس باستخدام العصا البيضاء.",
    target: 60000,
    raised: 45000,
    image: "/images/roya/img6.jpg",
    color: "accent",
  },
]

export default function Donations() {
  return (
    <section id="donate" className="relative overflow-hidden py-24">
      <div className="absolute left-0 top-1/2 -z-10 h-80 w-80 -translate-y-1/2 rounded-full bg-primary-light/55 blur-[90px]" />
      <div className="absolute right-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-secondary-light/50 blur-[90px]" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-white px-4 py-1.5 text-sm font-bold text-primary">
            فرص التبرع
          </span>
          <h2 className="mt-4 text-3xl font-bold text-dark md:text-5xl">
            مشاريع <span className="text-primary">التمكين والعطاء</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600">اختر المشروع الأقرب لقلبك وكن شريكاً في صناعة أثر يستنير به بصير.</p>
        </div>
      </div>

      <div className="relative mx-auto max-w-[100vw] overflow-hidden pb-8">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#f6f9fc] to-transparent md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#f6f9fc] to-transparent md:w-24" />

        <div
          className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-8 pt-4 md:px-10"
          aria-label="قائمة مشاريع التبرع"
        >
          {projects.map((project) => {
            const percentage = Math.min(Math.round((project.raised / project.target) * 100), 100)
            const colorClass =
              project.color === "primary"
                ? "bg-primary"
                : project.color === "secondary"
                  ? "bg-secondary"
                  : "bg-accent"
            const textClass =
              project.color === "primary"
                ? "text-primary"
                : project.color === "secondary"
                  ? "text-secondary-dark"
                  : "text-accent-dark"

            return (
              <article
                key={project.id}
                className="soft-card snap-center sm:snap-start w-[84vw] shrink-0 overflow-hidden rounded-[1.75rem] border border-white/80 md:w-[360px]"
              >
                <div className="relative h-52 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/25 to-transparent" />

                  <div className="absolute right-4 top-4 rounded-full bg-white/25 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                    صدقة جارية
                  </div>

                  <h3 className="absolute bottom-4 right-4 left-4 text-xl font-bold text-white">{project.title}</h3>
                </div>

                <div className="space-y-5 p-5">
                  <p className="min-h-16 text-sm leading-relaxed text-slate-600">{project.description}</p>

                  <div className="rounded-2xl border border-primary/10 bg-white/80 p-4">
                    <div className="mb-3 flex items-end justify-between text-sm font-bold">
                      <div>
                        <div className="text-xs text-slate-500">المبلغ المجمع</div>
                        <div className={textClass}>{project.raised.toLocaleString("ar-SA")} ر.س</div>
                      </div>
                      <div className="text-left">
                        <div className="text-xs text-slate-500">الهدف</div>
                        <div className="text-dark">{project.target.toLocaleString("ar-SA")} ر.س</div>
                      </div>
                    </div>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div className={`${colorClass} h-full rounded-full`} style={{ width: `${percentage}%` }} />
                    </div>
                  </div>

                  <Button className={`h-11 w-full gap-2 ${colorClass}`}>
                    <Heart className="h-4 w-4" />
                    تبرع الآن
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
