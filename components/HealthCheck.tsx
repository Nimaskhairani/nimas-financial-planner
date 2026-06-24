"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, DollarSign, Activity, TrendingUp, AlertTriangle, Target, ArrowRight } from "lucide-react";

const topics = [
  { icon: Shield, color: "from-emerald-50", border: "border-emerald-100", stroke: "#10B981", label: "Dana Darurat", sub: "Berapa bulan pengeluaran?" },
  { icon: DollarSign, color: "from-blue-50", border: "border-blue-100", stroke: "#3b82f6", label: "Rasio Cicilan", sub: "Porsi cicilan dari income" },
  { icon: Activity, color: "from-purple-50", border: "border-purple-100", stroke: "#8b5cf6", label: "Cashflow", sub: "Arus masuk vs keluar" },
  { icon: TrendingUp, color: "from-yellow-50", border: "border-yellow-100", stroke: "#eab308", label: "Investasi", sub: "Portofolio dan tujuan" },
  { icon: AlertTriangle, color: "from-red-50", border: "border-red-100", stroke: "#ef4444", label: "Proteksi", sub: "Asuransi jiwa & kesehatan" },
  { icon: Target, color: "from-teal-50", border: "border-teal-100", stroke: "#14b8a6", label: "Tujuan Keuangan", sub: "Jangka pendek & panjang" },
];

export default function HealthCheck() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="health-check" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">
            Assessment Gratis
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-3 mb-4">
            Seberapa Sehat Kondisi<br />Keuangan Anda?
          </h2>
          <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
            Assessment singkat <strong className="text-gray-700">3 menit</strong> untuk membantu
            memahami kondisi keuangan Anda saat ini.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {topics.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                className={`bg-gradient-to-br ${t.color} to-white border ${t.border} rounded-2xl p-5 text-center hover:-translate-y-1 hover:shadow-md transition-all duration-200`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{ background: t.stroke + "22" }}>
                  <Icon size={22} color={t.stroke} />
                </div>
                <p className="font-semibold text-gray-800 text-sm">{t.label}</p>
                <p className="text-gray-500 text-xs mt-1">{t.sub}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.5 }}
        >
          <a
            href="https://tally.so/r/obgjZe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-10 py-4 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/30 hover:shadow-xl text-base"
          >
            Mulai Assessment Sekarang
            <ArrowRight size={18} />
          </a>
          <p className="text-gray-400 text-xs mt-3">Gratis · 3 menit · Tanpa kartu kredit</p>
        </motion.div>
      </div>
    </section>
  );
}
