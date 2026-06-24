"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Clock, CheckCircle, ArrowRight } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="tentang" className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left: avatar */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65 }}
          >
            <div className="relative">
              <div className="w-full aspect-square max-w-sm mx-auto bg-gradient-to-br from-[#0F172A] to-[#334155] rounded-2xl flex items-center justify-center relative overflow-hidden shadow-2xl">
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" viewBox="0 0 200 200" fill="none">
                    <circle cx="100" cy="80" r="40" fill="white" />
                    <ellipse cx="100" cy="160" rx="70" ry="50" fill="white" />
                  </svg>
                </div>
                {/* Avatar placeholder */}
                <div className="relative z-10 text-center px-6">
                  <div className="w-28 h-28 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white/20">
                    <svg width="56" height="56" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <p className="text-white font-bold text-lg leading-tight">Nimas Rochma Khairani</p>
                  <p className="text-emerald-300 text-xs mt-1 font-medium">AWP · QWP</p>
                </div>
                {/* Focus card */}
                <div className="absolute bottom-6 left-4 right-4 bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                  <p className="text-white text-xs font-medium text-center">
                    Fokus: Membantu keluarga muda dan profesional membuat keputusan keuangan yang lebih baik.
                  </p>
                </div>
              </div>

              {/* Stats badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <CheckCircle size={18} color="#10B981" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Klien Puas</p>
                    <p className="font-bold text-gray-800">50+ Klien</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: bio */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.65 }}
          >
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">
              Tentang Saya
            </span>
            <h2 className="text-3xl font-bold text-[#0F172A] mt-3 mb-5">
              Nimas Rochma Khairani,<br />
              <span className="text-emerald-600">AWP, QWP</span>
            </h2>

            <div className="space-y-4 text-gray-600 text-[15px] leading-relaxed mb-8">
              <p>
                Saya adalah Certified Financial Planner bergelar{" "}
                <strong className="text-gray-800">AWP (Associate Wealth Planner)</strong> dan{" "}
                <strong className="text-gray-800">QWP (Qualified Wealth Planner)</strong> yang
                berdedikasi membantu keluarga muda dan profesional membangun fondasi keuangan yang kuat.
              </p>
              <p>
                Dengan sertifikasi resmi dan pengalaman mendampingi lebih dari 50 klien, saya membantu
                Anda merencanakan masa depan finansial secara terstruktur dan realistis.
              </p>
              <p>
                Pendekatan saya adalah memahami kondisi dan tujuan unik setiap klien, kemudian menyusun
                action plan yang konkret dan dapat langsung dijalankan dalam kehidupan sehari-hari.
              </p>
            </div>

            {/* Credentials */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                <div className="w-8 h-8 bg-[#0F172A]/10 rounded-lg flex items-center justify-center mb-2">
                  <GraduationCap size={16} color="#0F172A" />
                </div>
                <p className="text-xs font-semibold text-gray-700">AWP &amp; QWP</p>
                <p className="text-xs text-gray-400 mt-0.5">Sertifikasi resmi</p>
              </div>
              <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                <div className="w-8 h-8 bg-[#0F172A]/10 rounded-lg flex items-center justify-center mb-2">
                  <Clock size={16} color="#0F172A" />
                </div>
                <p className="text-xs font-semibold text-gray-700">50+ Klien</p>
                <p className="text-xs text-gray-400 mt-0.5">Berhasil didampingi</p>
              </div>
            </div>

            <a
              href="https://calendly.com/bagasrespatimuhammad/financial-health-check"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-[#334155] text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm shadow-lg"
            >
              Mulai Konsultasi
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
