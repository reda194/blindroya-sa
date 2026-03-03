"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    text: "الحمد لله، بفضل جهود المدربين في الجمعية تمكنت من إتقان استخدام العصا البيضاء والتنقل باستقلالية تامة، مما أعاد لي ثقتي بنفسي.",
    author: "عبدالرحمن الشمري",
    role: "مستفيد من برامج التأهيل",
    initials: "عش",
    badge: "برنامج الاستقلالية",
  },
  {
    text: "كفالتي لبرنامج تدريبي أحد شبابنا المكفوفين جعلتني أشعر ببركة حقيقية، ورؤية الشاب يلتحق بسوق العمل كانت أجمل مكافأة.",
    author: "محمد العبدالله",
    role: "متبرع وداعم",
    initials: "مع",
    badge: "شريك مستمر",
  },
  {
    text: "الأساليب التعليمية الحديثة والتقنيات التقنية في الجمعية رفعت حماس أبنائي بشكل ملحوظ، والنتائج في دراستهم العادية كانت مبهرة.",
    author: "خالد الرويلي",
    role: "ولي أمر",
    initials: "خر",
    badge: "برنامج الموهوبين",
  },
  {
    text: "المتابعة المستمرة من فريق الجمعية والدعم النفسي أعطانا ثقة عالية، وشعرنا أن أبناءنا في بيئة آمنة وداعمة لمستقبلهم.",
    author: "أم خالد العنزي",
    role: "ولية أمر",
    initials: "أخ",
    badge: "متابعة أسرية",
  },
  {
    text: "الاستشارات القانونية التي قدمتها الجمعية ساعدتني كثيراً في معرفة حقوقي والمطالبة بها في بيئة العمل، كانت تجربة ممتازة.",
    author: "فهد المطيري",
    role: "مستفيد",
    initials: "فم",
    badge: "الدعم القانوني",
  },
  {
    text: "أكثر ما أعجبني وضح الرسالة والشفافية في البرامج، كل مساهمة لها أثر ظاهر في تحسين جودة حياة المكفوفين بشكل احترافي.",
    author: "نورة الشمري",
    role: "داعم مجتمعي",
    initials: "نش",
    badge: "دعم نوعي",
  },
]

const partnerLogos = [
  { src: "/images/logos/hrsd.png", alt: "وزارة الموارد البشرية والتنمية الاجتماعية" },
  { src: "/images/logos/sdb.png", alt: "بنك التنمية الاجتماعية" },
  { src: "/images/logos/council_jouf.jpg", alt: "مجلس الجمعيات الأهلية بالجوف" },
  { src: "/images/logos/ncnp.png", alt: "المركز الوطني لتنمية القطاع غير الربحي" },
  { src: "/images/logos/council_ngos.png", alt: "مجلس الجمعيات الأهلية" },
]

function TestimonialCard({
  text,
  author,
  role,
  initials,
  badge,
}: {
  text: string
  author: string
  role: string
  initials: string
  badge: string
}) {
  return (
    <article dir="rtl" className="soft-card w-[332px] shrink-0 rounded-[1.65rem] p-5 md:w-[365px]">
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
          <Quote className="h-4 w-4 fill-current" />
        </span>
        <div className="flex gap-1 text-secondary">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="h-4 w-4 fill-current" />
          ))}
        </div>
      </div>

      <p className="min-h-[102px] text-[1rem] leading-relaxed text-slate-700">&quot;{text}&quot;</p>

      <div className="mt-5 border-t border-primary/12 pt-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">
            {initials}
          </span>
          <div>
            <h3 className="text-base font-bold text-dark">{author}</h3>
            <p className="text-sm font-bold text-primary">{role}</p>
          </div>
        </div>
        <span className="mt-3 inline-flex rounded-full border border-secondary/45 bg-secondary-light px-2.5 py-1 text-xs font-bold text-secondary-dark">
          {badge}
        </span>
      </div>
    </article>
  )
}

function RowLoop({ items, reverse = false }: { items: typeof testimonials; reverse?: boolean }) {
  const doubled = [...items, ...items]

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_left,transparent,black_10%,black_90%,transparent)]" dir="ltr">
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: reverse ? 34 : 30, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((item, index) => (
          <TestimonialCard key={`${item.author}-${index}`} {...item} />
        ))}
      </motion.div>
    </div>
  )
}

function PartnersLoop() {
  const doubled = [...partnerLogos, ...partnerLogos]

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_left,transparent,black_12%,black_88%,transparent)]" dir="ltr">
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((logo, idx) => (
          <article
            key={`${logo.alt}-${idx}`}
            className="w-[220px] shrink-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_12px_24px_-20px_rgba(31,95,43,.45)]"
            aria-label={logo.alt}
          >
            <div className="relative mx-auto h-14 w-full">
              <Image src={logo.src} alt={logo.alt} fill sizes="220px" className="object-contain" />
            </div>
          </article>
        ))}
      </motion.div>
    </div>
  )
}

export default function Testimonials() {
  const firstRow = testimonials.slice(0, 3)
  const secondRow = testimonials.slice(3)

  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#f7fbf2_0%,#f3f7ee_60%,#f1f4eb_100%)]" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-dark md:text-5xl">
            شركاء <span className="text-secondary-dark">النجاح</span> والأثر
          </h2>
          <p className="mt-4 text-lg text-slate-600">آراء وتجارب حيّة من مستفيدين وداعمين، تُعرض بسلسلة متحركة مستمرة.</p>
        </div>
      </div>

      <div className="space-y-4">
        <RowLoop items={firstRow} />
        <RowLoop items={secondRow} reverse />
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 lg:px-8">
        <div className="rounded-[2rem] border border-primary/14 bg-gradient-to-l from-secondary-light/55 via-white to-primary-light/45 p-6 md:p-8">
          <div className="mb-6 text-center">
            <span className="inline-flex rounded-full border border-primary/20 bg-white/85 px-4 py-1.5 text-sm font-bold text-primary">
              جهات داعمة وشركاء نجاح
            </span>
          </div>
          <PartnersLoop />
        </div>
      </div>
    </section>
  )
}
