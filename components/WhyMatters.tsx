"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  AlertCircle, TrendingDown, HelpCircle,
  CreditCard, Clock, Shield, CheckCircle,
} from "lucide-react";

const painPoints = [
  {
    icon: AlertCircle,
    color: "bg-red-50",
    stroke: "#ef4444",
    title: "Tidak Tahu Kondisi Keuangan",
    desc: "Tidak ada gambaran jelas tentang kondisi finansial saat ini.",
  },
  {
    icon: TrendingDown,
    color: "bg-orange-50",
    stroke: "#f97316",
    title: "Penghasilan Naik, Tabungan Tidak",
    desc: "Lifestyle inflation menggerus seluruh kenaikan pendapatan.",
  },
  {
    icon: HelpCircle,
    color: "bg-yellow-50",
    stroke: "#eab308",
    title: "Bingung Memilih Investasi",
    desc: "Terlalu banyak pilihan tanpa tahu mana yang sesuai profil risiko.",
  },
  {
    icon: CreditCard,
    color: "bg-red-50",
    stroke: "#ef4444",
    title: "Cicilan Terlalu Besar",
    desc: "Debt-to-income ratio sudah melebihi batas aman.",
  },
  {
    icon: Clock,
    color: "bg-purple-50",
    stroke: "#8b5cf6",
    title: "Belum Ada Rencana Pensiun",
    desc: "Pensiun terasa jauh, padahal persiapannya harus dimulai sekarang.",
  },
  {
    icon: Shield,
    color: "bg-blue-50",
    stroke: "#3b82f6",
    title: "Proteksi Belum Memadai",
    desc: "Tidak yakin apakah asuransi yang dimiliki sudah cukup.",
  },
];

function Card({ item, i }: { item: typeof painPoints[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = item.icon;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.06, duration: 0.5 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
    >
      <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}>
        <Icon size={18} color={item.stroke} />
      </div>
      <div>
        <h3 className="font-semibold text-gray-800 text-sm mb-1">{item.title}</h3>
        <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  );
}

export default function WhyMatters() {
  const headRef = useRef(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });

  return (
    <section id="why" className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">
            Kenapa Ini Penting
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-3 leading-tight">
            Mengapa Banyak Orang Kesulitan<br className="hidden md:block" />
            Mencapai Tujuan Keuangan?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {painPoints.map((item, i) => (
            <Card key={item.title} item={item} i={i} />
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://tally.so/r/obgjZe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-[#334155] text-white font-semibold px-8 py-4 rounded-xl transition-all text-sm shadow-lg hover:shadow-xl"
          >
            <CheckCircle size={18} />
            Lakukan Financial Health Check Gratis
          </a>
        </div>
      </div>
    </section>
  );
}
