"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    icon: "💅",
    title: "Маникюр & Педикюр",
    description:
      "Ваши руки заслуживают внимания. Гель, покрытие, дизайн — от классики до арт-маникюра.",
    price: "2 500",
  },
  {
    icon: "✂️",
    title: "Стрижка & Укладка",
    description:
      "Стрижка, которая работает на вас каждый день. Авторские техники, адаптированные под ваш тип волос.",
    price: "3 500",
  },
  {
    icon: "🎨",
    title: "Окрашивание",
    description:
      "Балаяж, омбре, однотонное — создаём цвет, который выглядит как рождённый природой.",
    price: "6 000",
  },
  {
    icon: "👁️",
    title: "Брови & Ресницы",
    description:
      "Правильная форма меняет лицо. Ламинирование, архитектура, наращивание — результат говорит сам за себя.",
    price: "1 800",
  },
  {
    icon: "🌿",
    title: "Уход за волосами",
    description:
      "Восстанавливающие ритуалы для волос: кератин, ботокс, нанопластика. Эффект с первой процедуры.",
    price: "5 500",
  },
  {
    icon: "✨",
    title: "Макияж & Образ",
    description:
      "Дневной, вечерний, свадебный. Подчёркиваем то, что делает вас — вами.",
    price: "4 000",
  },
];

function ServiceCard({
  icon,
  title,
  description,
  price,
  index,
  inView,
}: (typeof services)[0] & { index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 12px 50px rgba(201,150,122,0.22)",
      }}
      className="group relative bg-[#FFFAF8] rounded-3xl p-8 shadow-[0_8px_40px_rgba(201,150,122,0.10)] border border-[#C9967A]/0 hover:border-[#D4AF8A]/40 transition-all duration-400 cursor-default"
    >
      {/* Gold accent top bar */}
      <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#D4AF8A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      <span className="text-4xl mb-6 block">{icon}</span>

      <h3 className="font-display text-2xl font-bold text-[#2C1810] mb-3 leading-tight">
        {title}
      </h3>

      <p className="font-sans text-sm text-[#8B6E65] leading-relaxed mb-8">
        {description}
      </p>

      <div className="flex items-center justify-between">
        <div>
          <span className="font-sans text-[10px] tracking-[0.15em] uppercase text-[#8B6E65]">
            от
          </span>
          <span className="font-display text-2xl font-bold text-[#C9967A] ml-2">
            {price} ₽
          </span>
        </div>
        <span className="font-sans text-[11px] tracking-[0.1em] uppercase text-[#D4AF8A] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Записаться →
        </span>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="services" ref={ref} className="py-28 md:py-36 bg-[#FDF6F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20"
        >
          <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9967A] mb-4">
            Что мы делаем
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-display text-5xl md:text-6xl font-bold text-[#2C1810] leading-tight">
              Наши услуги
            </h2>
            <p className="font-sans text-base text-[#8B6E65] max-w-sm leading-relaxed">
              Каждая процедура — это ритуал заботы о себе
            </p>
          </div>
          <div className="mt-8 h-px bg-[#C9967A]/20" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
