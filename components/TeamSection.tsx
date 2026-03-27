"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const team = [
  {
    name: "Анастасия Лорен",
    role: "Топ-стилист, колорист",
    bio: "10 лет в профессии. Специализация: окрашивание сложными техниками и трансформирующие стрижки.",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
    specialty: "Окрашивание",
  },
  {
    name: "Мила Вуд",
    role: "Nail-художник",
    bio: "Призёр международных чемпионатов. Создаёт маникюр, который становится украшением.",
    photo: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&q=80",
    specialty: "Маникюр",
  },
  {
    name: "Диана Рей",
    role: "Бровист, lash-мастер",
    bio: "Автор авторской техники архитектуры бровей. Клиенты приезжают со всего города.",
    photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80",
    specialty: "Брови & Ресницы",
  },
  {
    name: "Сара Эль",
    role: "Мастер по уходу за волосами",
    bio: "Сертифицированный специалист Kerastase и Olaplex. Возвращает жизнь даже сильно повреждённым волосам.",
    photo: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=600&q=80",
    specialty: "Уход за волосами",
  },
];

function TeamCard({
  name,
  role,
  bio,
  photo,
  specialty,
  index,
  inView,
}: (typeof team)[0] & { index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      className="group relative"
    >
      {/* Photo */}
      <div className="relative w-full overflow-hidden rounded-2xl" style={{ aspectRatio: "3/4" }}>
        <Image
          src={photo}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        {/* Gradient overlay always */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/70 via-transparent to-transparent" />

        {/* Hover overlay with CTA */}
        <div className="absolute inset-0 bg-[#1C0F0A]/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
          <motion.a
            href="#booking"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-3 rounded-full bg-[#FFFAF8] text-[#2C1810] font-sans text-[11px] tracking-[0.15em] uppercase font-medium cursor-pointer"
          >
            Записаться к мастеру
          </motion.a>
        </div>

        {/* Specialty badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full bg-[#FFFAF8]/15 backdrop-blur-sm text-[#FFFAF8] font-sans text-[10px] tracking-[0.12em] uppercase border border-[#D4AF8A]/30">
            {specialty}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-5 px-1">
        <h3 className="font-display text-xl font-bold text-[#2C1810] leading-tight">{name}</h3>
        <p className="font-sans text-[11px] tracking-[0.12em] uppercase text-[#C9967A] mt-1 mb-3">
          {role}
        </p>
        <p className="font-sans text-sm text-[#8B6E65] leading-relaxed">{bio}</p>
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="team"
      ref={ref}
      className="py-28 md:py-36 bg-gradient-to-b from-[#FDF6F0] to-[#F9EDE8]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20 text-center"
        >
          <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9967A] mb-4">
            Наша команда
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-[#2C1810] leading-tight mb-6">
            Мастера, которым доверяют
          </h2>
          <p className="font-sans text-base text-[#8B6E65] max-w-xl mx-auto leading-relaxed">
            Каждый из нас — это годы практики, сотни счастливых клиентов и настоящая любовь к своему делу
          </p>
          <div className="mt-8 h-px bg-[#C9967A]/20 max-w-2xl mx-auto" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <TeamCard key={member.name} {...member} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
