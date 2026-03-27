"use client";

import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail } from "lucide-react";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
    </svg>
  );
}

const footerLinks = {
  Услуги: [
    "Маникюр & Педикюр",
    "Стрижка & Укладка",
    "Окрашивание",
    "Брови & Ресницы",
    "Уход за волосами",
    "Макияж & Образ",
  ],
  Мастера: [
    "Анастасия Лорен",
    "Мила Вуд",
    "Диана Рей",
    "Сара Эль",
  ],
  "О нас": [
    "История салона",
    "Наши ценности",
    "Сертификаты",
    "Карьера",
  ],
  Блог: [
    "Уход за волосами",
    "Маникюр",
    "Брови",
    "Стиль",
  ],
};

// Simple VK icon as SVG
function VkIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.162 18.994c.609 0 .858-.406.851-.915-.031-1.917.714-2.949 2.059-1.604 1.488 1.488 1.796 2.519 3.603 2.519h3.2c.808 0 1.126-.26.495-1.242-.902-1.41-4.496-5.074-4.496-5.074s3.513-4.688 4.244-5.788c.63-.964.251-1.39-.555-1.39h-3.403c-.673 0-.978.38-1.22.973 0 0-1.486 3.964-3.589 6.538-.681.819-1.144.598-1.144-.226V7.649c0-.791-.209-1.149-.793-1.149H9.206c-.426 0-.683.314-.683.614 0 .765.928.941.928 3.091v4.67c0 1.006-.181 1.19-.573 1.19-1.047 0-3.593-3.964-5.11-8.502C3.47 6.489 3.19 6.5 2.467 6.5H.067C-.645 6.5-1 6.79-1 7.4c0 .84 1.047 5.015 4.868 10.532C6.699 21.507 9.386 23 11.85 23c1.418 0 1.591-.318 1.591-1.015v-2.575c0-.639.136-.994.721-.416z" />
    </svg>
  );
}

export default function Footer() {
  const handleNav = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="about" className="bg-[#2C1810] text-[#FFFAF8]">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="mb-5">
              <p className="font-display text-2xl font-bold tracking-[0.25em] uppercase text-[#FFFAF8]">
                LUMIÈRE
              </p>
              <p className="font-display text-base italic font-normal tracking-[0.1em] text-[#D4AF8A] -mt-0.5">
                beauté
              </p>
            </div>
            <p className="font-display text-base italic text-[#8B6E65] leading-relaxed mb-8 max-w-xs">
              «Красота — это не привилегия. Это выбор.»
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { icon: <InstagramIcon size={18} />, label: "Instagram", href: "https://instagram.com" },
                { icon: <Send size={18} />, label: "Telegram", href: "https://t.me" },
                { icon: <VkIcon size={18} />, label: "VK", href: "https://vk.com" },
              ].map(({ icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.1, color: "#D4AF8A" }}
                  className="w-10 h-10 rounded-full border border-[#FFFAF8]/15 flex items-center justify-center text-[#8B6E65] hover:text-[#D4AF8A] hover:border-[#D4AF8A]/40 transition-colors duration-300"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="lg:col-span-1">
              <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#D4AF8A] mb-5">
                {category}
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => handleNav("#services")}
                      className="font-sans text-sm text-[#8B6E65] hover:text-[#FFFAF8] transition-colors duration-300 cursor-pointer bg-transparent border-none text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-14 mb-10 h-px bg-[#FFFAF8]/8" />

        {/* Contacts row */}
        <div className="flex flex-wrap gap-8 text-sm">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-[#8B6E65] hover:text-[#D4AF8A] transition-colors duration-300"
          >
            <MapPin size={15} className="text-[#C9967A]" />
            <span className="font-sans">Москва, ул. Арбат, 24</span>
          </a>
          <a
            href="tel:+74951234567"
            className="flex items-center gap-2.5 text-[#8B6E65] hover:text-[#D4AF8A] transition-colors duration-300"
          >
            <Phone size={15} className="text-[#C9967A]" />
            <span className="font-sans">+7 (495) 123-45-67</span>
          </a>
          <a
            href="mailto:hello@lumiere-beaute.ru"
            className="flex items-center gap-2.5 text-[#8B6E65] hover:text-[#D4AF8A] transition-colors duration-300"
          >
            <Mail size={15} className="text-[#C9967A]" />
            <span className="font-sans">hello@lumiere-beaute.ru</span>
          </a>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-[#FFFAF8]/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-[12px] text-[#8B6E65]/60">
            © 2026 LUMIÈRE BEAUTÉ. Все права защищены.
          </p>
          <div className="flex gap-6">
            <button className="font-sans text-[12px] text-[#8B6E65]/60 hover:text-[#8B6E65] transition-colors cursor-pointer bg-transparent border-none">
              Политика конфиденциальности
            </button>
            <button className="font-sans text-[12px] text-[#8B6E65]/60 hover:text-[#8B6E65] transition-colors cursor-pointer bg-transparent border-none">
              Оферта
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
