"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { Plus, X } from "lucide-react";

const faqs = [
  {
    q: "Apa perbedaan Financial Health Check dan Financial Planning?",
    a: "Financial Health Check adalah assessment awal gratis 15–20 menit yang memberikan gambaran umum kondisi keuangan Anda — seperti check-up kesehatan umum. Financial Planning Session adalah sesi mendalam 60–90 menit yang menghasilkan action plan komprehensif untuk tujuan keuangan spesifik Anda seperti rumah, pendidikan anak, atau pensiun.",
  },
  {
    q: "Apakah konsultasi dilakukan online?",
    a: "Ya, semua sesi konsultasi dilakukan secara online via Google Meet. Ini memudahkan Anda berkonsultasi dari mana saja tanpa perlu repot datang ke kantor. Anda hanya perlu koneksi internet yang stabil.",
  },
  {
    q: "Berapa lama sesi konsultasi?",
    a: "Financial Health Check berlangsung 15–20 menit. Financial Planning Session berlangsung 60–90 menit. Monthly Coaching check-in biasanya 30–45 menit per sesi. Semua waktu disesuaikan dengan kebutuhan diskusi Anda.",
  },
  {
    q: "Apakah saya akan mendapatkan laporan?",
    a: "Ya. Setelah Financial Planning Session, Anda akan menerima Action Plan PDF yang berisi ringkasan kondisi keuangan, rekomendasi spesifik, dan langkah-langkah konkret yang dapat langsung Anda jalankan.",
  },
  {
    q: "Apakah konsultasi cocok untuk pemula?",
    a: "Sangat cocok. Justru semakin awal Anda mulai, semakin baik hasilnya. Sesi dijelaskan dengan bahasa sederhana tanpa jargon keuangan yang membingungkan. Tidak ada pertanyaan yang terlalu dasar — setiap orang punya titik awal yang berbeda.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="faq" className="py-20 px-6 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-3">
            Pertanyaan yang Sering Ditanya
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.45 }}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-800 text-sm pr-4">{faq.q}</span>
                <div className="w-6 h-6 flex-shrink-0 text-gray-400 transition-transform duration-300" style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}>
                  <Plus size={20} />
                </div>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
