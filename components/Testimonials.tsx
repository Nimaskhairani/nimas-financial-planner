"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    initials: "RA",
    color: "bg-emerald-100 text-emerald-700",
    name: "Rina A.",
    role: "Profesional, 32 tahun",
    text: "Sebelum konsultasi, saya tidak punya gambaran ke mana uang saya pergi tiap bulan. Sekarang cashflow saya jauh lebih terstruktur dan saya sudah mulai investasi rutin.",
  },
  {
    initials: "DP",
    color: "bg-blue-100 text-blue-700",
    name: "Danu & Putri",
    role: "Pasangan baru menikah",
    text: "Kami baru menikah dan bingung harus mulai dari mana. Setelah sesi dengan Mba Nimas, kami punya roadmap yang jelas: dana darurat, KPR, dan investasi untuk masa depan.",
  },
  {
    initials: "FH",
    color: "bg-purple-100 text-purple-700",
    name: "Farid H.",
    role: "Karyawan swasta, 38 tahun",
    text: "Cicilan saya dulu hampir 50% dari income. Setelah coaching bulanan, saya berhasil restrukturisasi hutang dan kini punya lebih banyak ruang untuk menabung.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimoni" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Testimoni</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-3">Apa Kata Klien?</h2>
        </motion.div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {testimonials.map((t) => (
              <div key={t.name} className="min-w-full px-4 md:px-16">
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 max-w-2xl mx-auto">
                  <div className="flex items-center gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="#eab308" color="#eab308" />
                    ))}
                  </div>
                  <blockquote className="text-gray-600 text-base leading-relaxed mb-6 italic">
                    &ldquo;{t.text}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center font-bold text-sm`}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                      <p className="text-gray-400 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)}
              className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-[#0F172A] w-6" : "bg-gray-300"}`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrent((c) => (c + 1) % testimonials.length)}
              className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
