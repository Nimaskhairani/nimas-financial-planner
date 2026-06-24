"use client";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { CheckCircle, Calendar, TrendingUp, Users } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 pb-16 px-6 relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#0F172A]">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-emerald-500/5 blur-3xl" />
        {/* Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — copy */}
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-emerald-400 text-xs font-medium px-3 py-1.5 rounded-full mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Financial Planner Bersertifikat — AWP · QWP
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-white leading-[1.15] tracking-tight mb-6"
            >
              Kelola Keuangan dengan<br />
              <span className="text-emerald-400">Lebih Terarah</span><br />
              dan Terencana
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg"
            >
              Saya membantu keluarga muda dan profesional memahami kondisi
              keuangan mereka, menyusun prioritas, dan mencapai tujuan finansial
              dengan lebih terstruktur.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="https://tally.so/r/obgjZe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-6 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-500/25 text-sm"
              >
                <CheckCircle size={18} />
                Cek Kesehatan Keuangan Gratis
              </a>
              <a
                href="https://calendly.com/bagasrespatimuhammad/financial-health-check"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl transition-all text-sm backdrop-blur-sm"
              >
                <Calendar size={18} />
                Jadwalkan Konsultasi
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="flex items-center gap-6 mt-10 pt-8 border-t border-white/10"
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-white">50+</p>
                <p className="text-xs text-slate-400 mt-0.5">Klien Terbantu</p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <p className="text-2xl font-bold text-white">AWP &amp; QWP</p>
                <p className="text-xs text-slate-400 mt-0.5">Bersertifikat</p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <p className="text-2xl font-bold text-white">100%</p>
                <p className="text-xs text-slate-400 mt-0.5">Online & Fleksibel</p>
              </div>
            </motion.div>
          </div>

          {/* Right — Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.75, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-white/[0.07] backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-slate-400 text-xs">Financial Health Score</p>
                    <p className="text-white font-bold text-2xl mt-0.5">72 / 100</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <TrendingUp size={24} color="#10B981" />
                  </div>
                </div>

                {/* Score bars */}
                <div className="space-y-3 mb-6">
                  {[
                    { label: "Dana Darurat", val: 85, color: "bg-emerald-500", text: "text-emerald-400" },
                    { label: "Rasio Cicilan", val: 60, color: "bg-yellow-400", text: "text-yellow-400" },
                    { label: "Investasi", val: 45, color: "bg-blue-400", text: "text-blue-400" },
                    { label: "Proteksi", val: 80, color: "bg-emerald-500", text: "text-emerald-400" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">{item.label}</span>
                        <span className={item.text}>{item.val}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.val}%` }}
                          transition={{ delay: 0.8, duration: 0.9, ease: "easeOut" }}
                          className={`h-full ${item.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mini chart */}
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-slate-400 text-xs mb-3">Net Worth Progress</p>
                  <svg viewBox="0 0 220 60" className="w-full h-14" fill="none">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 50 Q20 45 40 38 Q60 30 80 32 Q100 34 120 20 Q140 8 160 12 Q180 16 200 8 L220 4"
                      stroke="#10B981"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M0 50 Q20 45 40 38 Q60 30 80 32 Q100 34 120 20 Q140 8 160 12 Q180 16 200 8 L220 4 L220 60 L0 60Z"
                      fill="url(#chartGrad)"
                    />
                  </svg>
                </div>
              </div>

              {/* Floating badge 1 */}
              <div className="absolute -top-5 -right-5 bg-white rounded-xl p-3 shadow-xl border border-gray-100 flex items-center gap-3">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <CheckCircle size={16} color="#10B981" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Action Plan</p>
                  <p className="text-sm font-semibold text-gray-800">Siap dikirim</p>
                </div>
              </div>

              {/* Floating badge 2 */}
              <div className="absolute -bottom-4 -left-5 bg-white rounded-xl p-3 shadow-xl border border-gray-100 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users size={16} color="#3b82f6" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Konsultasi</p>
                  <p className="text-sm font-semibold text-gray-800">Online & Fleksibel</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
