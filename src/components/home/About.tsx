"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ShieldCheck, Target, HeartHandshake, ArrowLeft } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 rounded-l-[4rem] -z-10 hidden lg:block" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-primary font-bold tracking-wider text-sm">من نحن؟</span>
              <h2 className="text-3xl md:text-5xl font-bold text-dark leading-tight">
                نسعى لبناء مجتمع <br/>
                <span className="text-secondary-dark">ممكن ومتكافئ الفرص</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                تعد جمعية المكفوفين الأهلية بمحافظة المدينة المنورة (رؤية) أول جمعية متخصصة في الإعاقة البصرية بالمنطقة. نعمل على تحسين جودة الحياة للأشخاص ذوي الإعاقة البصرية وتسهيل حياتهم بمختلف الجوانب.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-dark mb-1">الرسالة</h4>
                  <p className="text-slate-600">تقديم خدمات دعم وتأهيل المكفوفين في مختلف جوانب حياتهم.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-secondary-light flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-secondary-dark" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-dark mb-1">الأهداف</h4>
                  <p className="text-slate-600">تقديم جميع الاستشارات والتدريب وتطوير المهارات الحياتية لدعم استقلاليتهم.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button asChild variant="ghost" className="gap-2 px-0 hover:bg-transparent hover:text-primary-dark group text-base">
                <Link href="#contact">
                <span className="font-bold border-b border-primary pb-1 group-hover:border-primary-dark">اقرأ المزيد عن الجمعية</span>
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Visual Grid Gallery (Bento Box style) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 h-[500px]"
          >
            <div className="col-span-1 space-y-4">
              <div className="h-2/3 rounded-3xl overflow-hidden shadow-lg group relative">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: 'url(/images/roya/11.webp)' }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent group-hover:opacity-0 transition-opacity" />
              </div>
              <div className="h-1/3 rounded-3xl bg-secondary-light p-6 flex items-center justify-center shadow-inner relative overflow-hidden group">
                <HeartHandshake className="w-16 h-16 text-secondary-dark/50 group-hover:scale-110 group-hover:text-secondary-dark transition-all duration-300" />
              </div>
            </div>
            
            <div className="col-span-1 space-y-4 mt-8">
              <div className="h-1/3 rounded-3xl bg-primary-light p-6 flex flex-col justify-center shadow-inner group overflow-hidden relative">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/40 rounded-full blur-xl group-hover:bg-white/60 transition-colors" />
                <h3 className="text-3xl font-bold text-primary-dark">25+</h3>
                <span className="text-sm font-bold text-primary">عاماً من العطاء</span>
              </div>
              <div className="h-2/3 rounded-3xl overflow-hidden shadow-lg group relative border border-slate-100">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: 'url(/images/roya/10.jpg)' }} />
                <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/30 to-transparent group-hover:opacity-0 transition-opacity" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
