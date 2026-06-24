"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckSquare, BarChart2, Calendar, MessageCircle, FileText } from "lucide-react";

const steps = [
  { num: 1, icon: CheckSquare, color: "bg-emerald-500", shadow: "shadow-emerald-500/25", label: "Isi Financial Health Check", sub: "3 menit assessment" },
  { num: 2, icon: BarChart2, color: "bg-[#0F172A]", shadow: "", label: "Dapatkan Gambaran Kondisi", sub: "Ringkasan hasil assessment" },
  { num: 3, icon: Calendar, color: "bg-[#0F172A]", shadow: "", label: "Pilih Jadwal Konsultasi", sub: "Booking via Calendly" },
  { num: 4, icon: MessageCircle, color: "bg-[#0F172A]", shadow: "", label: "Diskusi Bersama Planner", sub: "Google Meet online" },
  { num: 5, icon: FileText, color: "bg-emerald-500", shadow: "shadow-emerald-500/25", label: "Terima Action Plan", sub: "Rekomendasi & next steps" },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="proses" className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Proses</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-3">Bagaimana Prosesnya?</h2>
          <p className="text-gray-500 mt-3 max-w-md mx-auto">
            Dari assessment hingga action plan, prosesnya sederhana dan terstruktur.
          </p>
        </motion.div>

        {/* Desktop: horizontal */}
        <div className="hidden md:block">
          <div className="flex items-center mb-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="flex items-center flex-1">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: i * 0.12, duration: 0.4 }}
                    className="flex flex-col items-center"
                  >
                    <div className={`w-14 h-14 ${step.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg ${step.shadow}`}>
                      {step.num}
                    </div>
                  </motion.div>
                  {i < steps.length - 1 && (
                    <div className="flex-1 h-0.5 mx-2 bg-gradient-to-r from-emerald-400 to-emerald-200" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-5 gap-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Icon size={18} color="#10B981" />
                  </div>
                  <h4 className="font-semibold text-gray-800 text-sm">{step.label}</h4>
                  <p className="text-gray-400 text-xs mt-1">{step.sub}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden space-y-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
              >
                <div className={`w-10 h-10 ${step.color} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}>
                  {step.num}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{step.label}</h4>
                  <p className="text-gray-500 text-sm mt-0.5">{step.sub}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
