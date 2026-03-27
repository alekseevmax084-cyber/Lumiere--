"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Tag {
  label: string;
  /** position of tag box in the 600×900 SVG coordinate space */
  tagX: number;
  tagY: number;
  /** anchor point on the silhouette */
  dotX: number;
  dotY: number;
  side: "left" | "right";
}

const tags: Tag[] = [
  { label: "Объём волос",     tagX: 60,  tagY: 80,  dotX: 290, dotY: 120, side: "left"  },
  { label: "Идеальные брови", tagX: 390, tagY: 160, dotX: 315, dotY: 190, side: "right" },
  { label: "Шёлковые ресницы",tagX: 400, tagY: 240, dotX: 318, dotY: 260, side: "right" },
  { label: "Glow кожа",       tagX: 55,  tagY: 340, dotX: 295, dotY: 360, side: "left"  },
  { label: "Маникюр гель",    tagX: 390, tagY: 620, dotX: 340, dotY: 650, side: "right" },
];

/* Elegant female silhouette path (standing pose, head tilted slightly) */
const SILHOUETTE = `
  M 295 30
  C 275 30 255 50 252 75
  C 249 100 260 120 270 135
  C 255 145 245 162 248 182
  C 252 205 268 215 278 222
  C 272 240 265 265 262 290
  C 258 315 260 335 268 352
  C 255 360 240 372 232 388
  C 218 408 210 432 208 455
  C 205 480 210 505 215 525
  C 208 528 198 535 195 548
  C 192 562 198 578 205 590
  C 212 602 222 610 230 616
  C 234 640 236 668 235 695
  C 234 720 228 745 225 768
  C 222 788 222 808 226 825
  C 230 840 238 850 248 855
  C 260 860 272 858 280 852
  C 285 865 286 878 284 890
  L 310 890
  C 308 878 308 865 314 852
  C 322 858 334 860 346 855
  C 356 850 364 840 368 825
  C 372 808 372 788 369 768
  C 366 745 360 720 359 695
  C 358 668 360 640 364 616
  C 372 610 382 602 389 590
  C 396 578 402 562 399 548
  C 396 535 386 528 379 525
  C 384 505 389 480 386 455
  C 384 432 376 408 362 388
  C 354 372 339 360 326 352
  C 334 335 336 315 332 290
  C 329 265 322 240 316 222
  C 326 215 342 205 346 182
  C 349 162 339 145 324 135
  C 334 120 345 100 342 75
  C 339 50 319 30 295 30
  Z
`;

export default function MannequinSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section
      ref={ref}
      className="relative bg-[#1C0F0A] overflow-hidden py-24 md:py-32"
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(212,175,138,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#D4AF8A]/60 mb-4">
            Комплексный подход
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-[#FFFAF8] leading-tight">
            Преображение
            <br />
            с <em className="italic text-[#D4AF8A]">головы до пят</em>
          </h2>
          <p className="font-sans text-base text-[#8B6E65] mt-6 max-w-md mx-auto leading-relaxed">
            Каждая деталь продумана. Каждая услуга — это отдельное искусство.
          </p>
        </motion.div>

        {/* SVG stage */}
        <div className="relative flex justify-center">
          <div className="relative w-full max-w-2xl" style={{ aspectRatio: "600/900" }}>
            <svg
              viewBox="0 0 600 900"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              {/* Connecting lines + dots — rendered below silhouette */}
              {tags.map((tag, i) => {
                const tagCenterX = tag.tagX + (tag.side === "left" ? 80 : 80);
                const tagCenterY = tag.tagY + 16;
                return (
                  <motion.g key={tag.label}>
                    {/* Line */}
                    <motion.line
                      x1={tagCenterX}
                      y1={tagCenterY}
                      x2={tag.dotX}
                      y2={tag.dotY}
                      stroke="#D4AF8A"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={inView ? { pathLength: 1, opacity: 0.5 } : {}}
                      transition={{ duration: 0.8, delay: 0.6 + i * 0.2 }}
                    />
                    {/* Dot on silhouette */}
                    <motion.circle
                      cx={tag.dotX}
                      cy={tag.dotY}
                      r="4"
                      fill="#D4AF8A"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={inView ? { scale: 1, opacity: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 + i * 0.2 }}
                    />
                  </motion.g>
                );
              })}

              {/* Silhouette */}
              <motion.path
                d={SILHOUETTE}
                fill="rgba(255,250,248,0.06)"
                stroke="rgba(212,175,138,0.45)"
                strokeWidth="1.5"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.2 }}
              />

              {/* Floating tag boxes */}
              {tags.map((tag, i) => {
                const W = 140;
                const H = 32;
                const x = tag.tagX;
                const y = tag.tagY - H / 2;

                return (
                  <motion.g
                    key={tag.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.2 }}
                  >
                    {/* Badge background */}
                    <rect
                      x={x}
                      y={y}
                      width={W}
                      height={H}
                      rx="16"
                      fill="rgba(255,250,248,0.06)"
                      stroke="rgba(212,175,138,0.55)"
                      strokeWidth="1"
                    />
                    {/* Badge text */}
                    <text
                      x={x + W / 2}
                      y={y + H / 2 + 1}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#FFFAF8"
                      fontSize="11"
                      fontFamily="var(--font-dm-sans), system-ui, sans-serif"
                      fontWeight="500"
                      letterSpacing="0.08em"
                    >
                      {tag.label}
                    </text>
                  </motion.g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
