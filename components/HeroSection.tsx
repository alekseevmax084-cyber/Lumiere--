"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Button from "./ui/Button";

const ticker = [
  "МАНИКЮР",
  "ОКРАШИВАНИЕ",
  "УХОД ЗА ВОЛОСАМИ",
  "БРОВИ",
  "РЕСНИЦЫ",
  "МАКИЯЖ",
  "SPA-ПРОЦЕДУРЫ",
];

const tickerText = ticker.join(" · ") + " · ";

export default function HeroSection() {
  const bookingRef = useRef<HTMLElement | null>(null);

  const handleScroll = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col bg-[#FDF6F0] overflow-hidden">
      {/* Main content */}
      <div className="flex flex-1 flex-col lg:flex-row min-h-screen">
        {/* Left — text */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-20 xl:px-28 pt-28 pb-20 lg:py-0 z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-sans text-[11px] font-medium tracking-[0.15em] uppercase text-[#C9967A] mb-8"
          >
            Премиальный салон красоты · Москва
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="font-display text-6xl md:text-7xl xl:text-8xl font-bold leading-[1.05] text-[#2C1810] mb-8"
          >
            Красота,
            <br />
            которую
            <br />
            <em className="italic text-[#C9967A]">чувствуют</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="font-sans text-base md:text-lg text-[#8B6E65] leading-relaxed max-w-md mb-12"
          >
            Мы не просто делаем причёски и маникюр. Мы создаём версию вас, которая
            входит в комнату — и остаётся в памяти.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="flex flex-wrap gap-4"
          >
            <Button size="lg" onClick={() => handleScroll("#booking")}>
              Записаться онлайн
            </Button>
            <Button size="lg" variant="ghost" onClick={() => handleScroll("#gallery")}>
              Смотреть работы
            </Button>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1.1, ease: "easeOut" }}
            className="origin-left mt-16 h-px bg-[#C9967A]/20 max-w-xs hidden lg:block"
          />
        </div>

        {/* Right — photo */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="relative w-full lg:w-[52%] min-h-[50vh] lg:min-h-screen flex-shrink-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1200&q=85"
            alt="Портрет клиентки салона LUMIÈRE BEAUTÉ"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="object-cover object-center"
          />
          {/* Soft gradient overlay for blending */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FDF6F0] via-[#FDF6F0]/10 to-transparent lg:block hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FDF6F0]/60 via-transparent to-transparent lg:hidden" />

          {/* Floating stat badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="absolute bottom-16 left-8 lg:-left-6 bg-[#FFFAF8] rounded-2xl px-6 py-4 shadow-[0_8px_40px_rgba(201,150,122,0.18)]"
          >
            <p className="font-display text-3xl font-bold text-[#2C1810]">1 200+</p>
            <p className="font-sans text-[11px] tracking-[0.12em] uppercase text-[#8B6E65] mt-0.5">
              довольных клиенток
            </p>
          </motion.div>

          {/* Rating badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.4 }}
            className="absolute top-28 right-6 lg:right-8 bg-[#FFFAF8] rounded-2xl px-5 py-3 shadow-[0_8px_40px_rgba(201,150,122,0.18)]"
          >
            <p className="font-sans text-[13px] font-medium text-[#D4AF8A]">★★★★★</p>
            <p className="font-display text-lg font-bold text-[#2C1810]">4.9 / 5.0</p>
            <p className="font-sans text-[10px] tracking-[0.12em] uppercase text-[#8B6E65]">
              средняя оценка
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Ticker */}
      <div className="relative bg-[#2C1810] overflow-hidden py-4">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap will-change-transform"
        >
          {[0, 1].map((n) => (
            <span
              key={n}
              className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#D4AF8A]/80 pr-0"
            >
              {tickerText}&nbsp;&nbsp;{tickerText}&nbsp;&nbsp;{tickerText}&nbsp;&nbsp;
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
