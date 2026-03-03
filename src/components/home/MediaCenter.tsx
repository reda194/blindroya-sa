"use client"

import { motion } from "framer-motion"
import { ArrowLeft, PlayCircle, Image as ImageIcon } from "lucide-react"

const news = [
  {
    id: 1,
    title: "تخريج الدفعة الجديدة من المتدربين على التقنيات المساعدة والإبصار وتوظيفهم",
    date: "12 ربيع الأول 1446",
    image: "/images/roya/7.jpg", 
    type: "article",
    span: "col-span-1 md:col-span-2 row-span-2"
  },
  {
    id: 2,
    title: "إطلاق ورش عمل 'بصيرتي' لتطوير مهارات الحياة اليومية",
    date: "05 شعبان 1445",
    image: "/images/roya/10.jpg", 
    type: "event",
    span: "col-span-1 row-span-1"
  },
  {
    id: 3,
    title: "فيديو: أثر كفالة المستفيدين (قصة نجاح الطالب عمر في دراسته العادية)",
    date: "22 جمادى الأولى 1445",
    image: "/images/roya/img3.jpg", 
    type: "video",
    span: "col-span-1 row-span-1"
  }
]

export default function MediaCenter() {
  return (
    <section id="media" className="py-24 bg-slate-50 relative overflow-hidden">
      
      {/* Decorative dots pattern */}
      <div className="absolute right-0 top-0 w-64 h-64 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiNlMmU4ZjAiLz48L3N2Zz4=')] opacity-50 mix-blend-multiply" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-2xl space-y-4">
            <span className="text-primary font-bold tracking-wider text-sm flex items-center gap-2">
              <ImageIcon className="w-4 h-4" /> المعرض الإخباري
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-dark tracking-tight">
              المركز <span className="text-primary">الإعلامي</span>
            </h2>
            <p className="text-lg text-slate-500 font-medium">
              تابع أحدث أخبارنا، وإصداراتنا المرئية والمقروءة التي توثق مسيرة العطاء.
            </p>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-dark transition-colors group">
            <span className="border-b-2 border-primary/30 group-hover:border-primary pb-1 transition-all">استعرض كل الأخبار</span>
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="relative md:hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-slate-50 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-slate-50 to-transparent" />

          <div className="scrollbar-hide flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 pt-1">
            {news.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                className="group relative h-[280px] w-[86vw] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-[1.5rem] shadow-md"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-black/10" />

                {item.type === "video" && (
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-white/30 p-3 text-white backdrop-blur-md">
                    <PlayCircle className="h-10 w-10" />
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="mb-3 inline-block rounded-full border border-white/10 bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                    {item.date}
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-white">{item.title}</h3>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="hidden auto-rows-[280px] gap-6 md:grid md:grid-cols-3">
          {news.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6, type: "spring" }}
              className={`group relative overflow-hidden rounded-[2rem] shadow-md transition-shadow hover:shadow-2xl ${item.span}`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-black/10 transition-opacity duration-500 group-hover:from-primary-dark/90" />

              <div className="absolute inset-0 flex flex-col justify-end p-8">
                {item.type === "video" && (
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform cursor-pointer rounded-full border border-white/20 bg-white/30 p-4 text-white shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:scale-125">
                    <PlayCircle className="h-12 w-12" />
                  </div>
                )}

                <div className="space-y-4 transform transition-transform duration-500 group-hover:translate-y-0 translate-y-2">
                  <div className="inline-block rounded-full border border-white/10 bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                    {item.date}
                  </div>
                  <h3 className={`font-bold leading-tight text-white ${item.span.includes("row-span-2") ? "text-2xl md:text-3xl lg:text-4xl" : "text-xl md:text-2xl"}`}>
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
