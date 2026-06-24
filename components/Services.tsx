"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, TrendingUp, Users } from "lucide-react";

const services = [
  {
    icon: CheckCircle,
    badge: "GRATIS",
    badgeColor: "bg-emerald-100 text-emerald-700",
    iconBg: "bg-emerald-100",
    iconColor: "#10B981",
    title: "Financial Health Check",
    duration: "15–20 Menit",
    tagline: "Review kondisi keuangan awal",
    features: ["Cashflow Review", "Dana Darurat", "Debt Ratio", "Prioritas Keuangan"],
    checkColor: "#10B981",
    cta: "Book Now",
    ctaClass: "bg-emerald-500 hover:bg-emerald-400 text-white",
    href: "https://tally.so/r/obgjZe",
    featured: false,
  },
  {
    icon: TrendingUp,
    badge: "BAYAR",
    badgeColor: "bg-white/10 text-emerald-400",
    iconBg: "bg-white/10",
    iconColor: "#10B981",
    title: "Financial Planning Session",
    duration: "60–90 Menit",
    tagline: "Sesi perencanaan komprehensif",
    features: ["Financial Goal Planning", "Dana Pendidikan", "KPR & Properti", "Investasi", "Perencanaan Pensiun", "Proteksi & Asuransi"],
    checkColor: "#10B981",
    cta: "Book Consultation",
    ctaClass: "bg-emerald-500 hover:bg-emerald-400 text-white",
    href: "https://calendly.com/bagasrespatimuhammad/financial-health-check",
    featured: true,
  },
  {
    icon: Users,
    badge: "BULANAN",
    badgeColor: "bg-blue-100 text-blue-700",
    iconBg: "bg-blue-100",
    iconColor: "#3b82f6",
    title: "Monthly Coaching",
    duration: "Per bulan",
    tagline: "Pendampingan & accountability",
    features: ["Monitoring Bulanan", "Accountability Check-in", "Evaluasi Progress", "Review Action Plan"],
    checkColor: "#3b82f6",
    cta: "Learn More",
    ctaClass: "bg-[#0F172A] hover:bg-[#334155] text-white",
    href: "#",
    featured: false,
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="layanan" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Layanan</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mt-3">Layanan</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.55 }}
                className={`relative rounded-2xl p-7 flex flex-col hover:-translate-y-1 transition-all duration-200 ${
                  svc.featured
                    ? "bg-[#0F172A] shadow-2xl"
                    : "bg-gray-50 border border-gray-200 shadow-sm"
                }`}
              >
                {svc.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="text-xs font-bold bg-emerald-500 text-white px-3 py-1 rounded-full shadow">
                      PALING POPULER
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between mb-5">
                  <div className={`w-10 h-10 ${svc.iconBg} rounded-xl flex items-center justify-center`}>
                    <Icon size={20} color={svc.iconColor} />
                  </div>
                  <span className={`text-xs font-semibold ${svc.badgeColor} px-2.5 py-1 rounded-full`}>
                    {svc.badge}
                  </span>
                </div>

                <h3 className={`font-bold text-xl mb-1 ${svc.featured ? "text-white" : "text-gray-900"}`}>
                  {svc.title}
                </h3>
                <p className={`text-sm mb-1 ${svc.featured ? "text-slate-400" : "text-gray-500"}`}>
                  {svc.duration}
                </p>
                <p className={`font-semibold text-sm mb-5 ${svc.featured ? "text-emerald-400" : "text-emerald-600"}`}>
                  {svc.tagline}
                </p>

                <ul className={`space-y-2.5 text-sm mb-8 flex-1 ${svc.featured ? "text-slate-300" : "text-gray-600"}`}>
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle size={14} color={svc.checkColor} />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  id={svc.featured ? "booking" : undefined}
                  href={svc.href}
                  target={svc.href.startsWith("http") ? "_blank" : undefined}
                  rel={svc.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`block text-center ${svc.ctaClass} font-semibold py-3 rounded-xl transition-all text-sm`}
                >
                  {svc.cta}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
