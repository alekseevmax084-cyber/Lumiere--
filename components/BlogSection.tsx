"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import Badge from "./ui/Badge";

const posts = [
  {
    title: "Как сохранить цвет окрашенных волос на 2 месяца дольше",
    tag: "Уход за волосами",
    read: "5 мин чтения",
    photo: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=80",
  },
  {
    title: "Утренний ритуал для бровей: 3 шага к идеальной форме",
    tag: "Брови",
    read: "3 мин чтения",
    photo: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=700&q=80",
  },
  {
    title: "Маникюр без сколов: секреты долгого покрытия",
    tag: "Маникюр",
    read: "4 мин чтения",
    photo: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700&q=80",
  },
];

function BlogCard({
  title,
  tag,
  read,
  photo,
  index,
  inView,
}: (typeof posts)[0] & { index: number; inView: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.12 }}
      whileHover={{ y: -4 }}
      className="group bg-[#FFFAF8] rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(201,150,122,0.10)] hover:shadow-[0_14px_52px_rgba(201,150,122,0.2)] transition-all duration-400 cursor-pointer"
    >
      {/* Photo */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9" }}>
        <Image
          src={photo}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-600 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-7">
        <div className="flex items-center gap-3 mb-5">
          <Badge variant="default">{tag}</Badge>
          <span className="font-sans text-[11px] text-[#8B6E65]/70 tracking-wide">{read}</span>
        </div>

        <h3 className="font-display text-xl font-bold text-[#2C1810] leading-snug mb-5 group-hover:text-[#C9967A] transition-colors duration-300">
          {title}
        </h3>

        <span className="font-sans text-[11px] tracking-[0.12em] uppercase text-[#C9967A] border-b border-[#C9967A]/30 pb-0.5 group-hover:border-[#C9967A] transition-colors duration-300">
          Читать →
        </span>
      </div>
    </motion.article>
  );
}

export default function BlogSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="blog" ref={ref} className="py-28 md:py-36 bg-gradient-to-b from-[#FDF6F0] to-[#F9EDE8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9967A] mb-4">
              Журнал
            </p>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-[#2C1810] leading-tight">
              Советы по уходу
            </h2>
          </div>
          <p className="font-sans text-base text-[#8B6E65] max-w-xs leading-relaxed md:text-right">
            Делимся знаниями бесплатно
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {posts.map((post, i) => (
            <BlogCard key={post.title} {...post} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
