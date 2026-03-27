"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useAnimationControls } from "framer-motion";
import StarRating from "./ui/StarRating";

const testimonials = [
  {
    text: "Пришла на окрашивание впервые — ушла с волосами мечты. Анастасия просто волшебница. Теперь только сюда.",
    name: "Екатерина М.",
    sub: "постоянная клиентка",
    initials: "ЕМ",
  },
  {
    text: "Маникюр держится уже 4 недели! Мила — настоящий художник, каждый раз делает что-то невероятное.",
    name: "Валерия К.",
    sub: "клиентка",
    initials: "ВК",
  },
  {
    text: "Наконец нашла своего бровиста. Диана изменила форму — и я буквально стала выглядеть моложе на 5 лет.",
    name: "Ольга Р.",
    sub: "клиентка",
    initials: "ОР",
  },
  {
    text: "Атмосфера как в Париже. Чай, аромат, внимание к деталям. Я сюда прихожу не только за красотой — но и за ощущением.",
    name: "Марина Д.",
    sub: "постоянная клиентка",
    initials: "МД",
  },
  {
    text: "После кератина Сары мои волосы стали шёлковыми. Эффект сохраняется уже 3 месяца. Рекомендую всем без исключения!",
    name: "Алина Н.",
    sub: "клиентка",
    initials: "АН",
  },
];

function TestimonialCard({ text, name, sub, initials }: (typeof testimonials)[0]) {
  return (
    <div className="flex-shrink-0 w-80 md:w-96 bg-[#FFFAF8] rounded-3xl p-8 shadow-[0_8px_40px_rgba(201,150,122,0.10)] border border-[#C9967A]/10 flex flex-col gap-5">
      <StarRating rating={5} />
      <p className="font-display text-lg italic font-normal text-[#2C1810] leading-relaxed flex-1">
        «{text}»
      </p>
      <div className="flex items-center gap-3 pt-2 border-t border-[#C9967A]/15">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9967A] to-[#D4AF8A] flex items-center justify-center flex-shrink-0">
          <span className="font-sans text-xs font-medium text-[#FFFAF8] tracking-wider">
            {initials}
          </span>
        </div>
        <div>
          <p className="font-sans text-sm font-medium text-[#2C1810]">{name}</p>
          <p className="font-sans text-[11px] text-[#8B6E65] tracking-wide">{sub}</p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10%" });
  const controls = useAnimationControls();
  const [paused, setPaused] = useState(false);
  const [trackWidth, setTrackWidth] = useState(0);

  // duplicate cards for seamless loop
  const allCards = [...testimonials, ...testimonials];

  useEffect(() => {
    if (trackRef.current) {
      setTrackWidth(trackRef.current.scrollWidth / 2);
    }
  }, []);

  useEffect(() => {
    if (!inView || trackWidth === 0) return;

    if (paused) {
      controls.stop();
    } else {
      controls.start({
        x: [-0, -trackWidth],
        transition: {
          duration: 32,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        },
      });
    }
  }, [inView, paused, trackWidth, controls]);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-28 md:py-36 bg-gradient-to-b from-[#F9EDE8] to-[#FDF6F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9967A] mb-4">
            Отзывы
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-[#2C1810] leading-tight mb-4">
            Что говорят наши
            <br />
            <em className="italic text-[#C9967A]">клиентки</em>
          </h2>
          <p className="font-sans text-sm text-[#8B6E65] tracking-wide">
            ★★★★★&nbsp;&nbsp;4.9 средняя оценка · более 1 200 отзывов
          </p>
        </motion.div>
      </div>

      {/* Carousel */}
      <div
        className="overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <motion.div
          ref={trackRef}
          animate={controls}
          className="flex gap-6 pl-6 will-change-transform"
          style={{ width: "max-content" }}
        >
          {allCards.map((card, i) => (
            <TestimonialCard key={`${card.name}-${i}`} {...card} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
