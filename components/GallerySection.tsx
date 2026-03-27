"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryPhoto {
  src: string;
  alt: string;
}

const photos: GalleryPhoto[] = [
  { src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80", alt: "Маникюр гель" },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80", alt: "Балаяж" },
  { src: "https://images.unsplash.com/photo-1515688594390-b649af70d282?w=600&q=80", alt: "Укладка волос" },
  { src: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=600&q=80", alt: "Маникюр арт" },
  { src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80", alt: "Уход за кожей" },
  { src: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=600&q=80", alt: "Брови" },
  { src: "https://images.unsplash.com/photo-1582095133179-bfd08e2fb6b8?w=600&q=80", alt: "Ресницы" },
  { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80", alt: "Стрижка" },
  { src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80", alt: "Маникюр nude" },
  { src: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=600&q=80", alt: "Окрашивание" },
  { src: "https://images.unsplash.com/photo-1547005327-786e5d6b7a21?w=600&q=80", alt: "Уход за волосами" },
  { src: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&q=80", alt: "Макияж" },
];

function Lightbox({
  photos,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return createPortal(
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-[#1C0F0A]/95 backdrop-blur-md flex items-center justify-center"
        onClick={onClose}
      >
        {/* Close */}
        <button
          className="absolute top-6 right-6 text-[#FFFAF8]/70 hover:text-[#FFFAF8] transition-colors z-10"
          onClick={onClose}
          aria-label="Закрыть"
        >
          <X size={28} />
        </button>

        {/* Prev */}
        <button
          className="absolute left-4 md:left-8 text-[#FFFAF8]/70 hover:text-[#FFFAF8] transition-colors z-10"
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          aria-label="Предыдущее"
        >
          <ChevronLeft size={36} />
        </button>

        {/* Image */}
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl max-h-[85vh] mx-16"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
            <Image
              src={photos[index].src.replace("w=600", "w=1200")}
              alt={photos[index].alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 95vw, 75vw"
            />
          </div>
          <p className="text-center font-sans text-sm text-[#D4AF8A] mt-4 tracking-widest uppercase">
            {photos[index].alt}
          </p>
        </motion.div>

        {/* Next */}
        <button
          className="absolute right-4 md:right-8 text-[#FFFAF8]/70 hover:text-[#FFFAF8] transition-colors z-10"
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          aria-label="Следующее"
        >
          <ChevronRight size={36} />
        </button>

        {/* Counter */}
        <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-sans text-xs tracking-widest text-[#FFFAF8]/40">
          {index + 1} / {photos.length}
        </span>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

export default function GallerySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIdx(i);
  const closeLightbox = () => setLightboxIdx(null);
  const prevPhoto = () =>
    setLightboxIdx((i) => (i !== null ? (i - 1 + photos.length) % photos.length : null));
  const nextPhoto = () =>
    setLightboxIdx((i) => (i !== null ? (i + 1) % photos.length : null));

  return (
    <section id="gallery" ref={ref} className="py-28 md:py-36 bg-[#F9EDE8]">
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
              Портфолио
            </p>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-[#2C1810] leading-tight">
              Работы, которые
              <br />
              говорят <em className="italic text-[#C9967A]">сами</em>
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-sm tracking-[0.12em] uppercase text-[#8B6E65] border-b border-[#C9967A]/40 pb-0.5 hover:text-[#C9967A] hover:border-[#C9967A] transition-colors duration-300 self-end"
          >
            Все работы в Instagram →
          </a>
        </motion.div>

        {/* Masonry grid via CSS columns */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => openLightbox(i)}
              className="relative break-inside-avoid rounded-2xl overflow-hidden cursor-pointer shadow-[0_4px_20px_rgba(44,24,16,0.08)] group"
              style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "4/3" : "1/1" }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-[#2C1810]/0 group-hover:bg-[#2C1810]/25 transition-all duration-400 flex items-end p-4">
                <span className="font-sans text-[10px] tracking-widest uppercase text-[#FFFAF8] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {photo.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <Lightbox
          photos={photos}
          index={lightboxIdx}
          onClose={closeLightbox}
          onPrev={prevPhoto}
          onNext={nextPhoto}
        />
      )}
    </section>
  );
}
