"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, Calendar } from "lucide-react";

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-blue-500/8 blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-emerald-400 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Mulai Hari Ini
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
            Mulai dari Memahami<br />Kondisi Keuangan Anda
          </h2>

          <p className="text-slate-300 text-lg mb-10 max-w-xl mx-auto">
            Lakukan Financial Health Check gratis dan temukan area yang perlu diperbaiki dalam kondisi keuangan Anda.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://tally.so/r/obgjZe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/30 hover:shadow-2xl text-sm"
            >
              <CheckCircle size={18} />
              Cek Kesehatan Keuangan Gratis
            </a>
            <a
              href="https://calendly.com/bagasrespatimuhammad/financial-health-check"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all text-sm backdrop-blur-sm"
            >
              <Calendar size={18} />
              Jadwalkan Konsultasi
            </a>
          </div>

          <p className="text-slate-500 text-xs mt-6">Gratis · Online · Tidak ada komitmen</p>
        </motion.div>
      </div>
    </section>
  );
}
