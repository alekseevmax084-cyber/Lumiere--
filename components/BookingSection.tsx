"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { CheckCircle, CheckIcon } from "lucide-react";
import Button from "./ui/Button";

const SERVICES = [
  "Маникюр & Педикюр",
  "Стрижка & Укладка",
  "Окрашивание",
  "Брови & Ресницы",
  "Уход за волосами",
  "Макияж & Образ",
];

const MASTERS = [
  "Анастасия Лорен — Стилист, колорист",
  "Мила Вуд — Nail-художник",
  "Диана Рей — Бровист, lash-мастер",
  "Сара Эль — Уход за волосами",
];

const TIMES = ["10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00"];

const PERKS = [
  "Подтверждение за 15 минут",
  "Напоминание за день до визита",
  "Перенос записи без штрафов",
  "Программа лояльности с первого визита",
];

interface FormData {
  service: string;
  master: string;
  name: string;
  phone: string;
  date: string;
  time: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
}

function sanitizeText(val: string): string {
  return val.replace(/[<>&"']/g, "");
}

function sanitizePhone(val: string): string {
  return val.replace(/[^\d+\-\s()]/g, "");
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = "Введите ваше имя (минимум 2 символа)";
  }
  const digits = data.phone.replace(/\D/g, "");
  if (digits.length !== 11) {
    errors.phone = "Введите номер телефона (11 цифр)";
  }
  if (!data.service) errors.service = "Выберите услугу";
  if (!data.date) errors.date = "Выберите дату";
  if (!data.time) errors.time = "Выберите время";
  return errors;
}

export default function BookingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  const [form, setForm] = useState<FormData>({
    service: "",
    master: "",
    name: "",
    phone: "",
    date: "",
    time: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const raw = e.target.value;
    const value =
      field === "name" || field === "service" || field === "master" || field === "time"
        ? sanitizeText(raw)
        : field === "phone"
        ? sanitizePhone(raw)
        : raw;
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((e) => ({ ...e, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cooldown) return;

    const errs = validateForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setCooldown(true);

    // Simulate API call (replace with real endpoint)
    await new Promise((r) => setTimeout(r, 1200));

    setLoading(false);
    setSubmitted(true);

    setTimeout(() => setCooldown(false), 3000);
  };

  const inputClass =
    "w-full bg-[#FFFAF8] border border-[#C9967A]/25 rounded-xl px-4 py-3.5 font-sans text-sm text-[#2C1810] placeholder-[#8B6E65]/50 focus:outline-none focus:border-[#C9967A]/70 focus:shadow-[0_0_0_3px_rgba(201,150,122,0.12)] transition-all duration-200";

  const errorClass = "font-sans text-xs text-red-400 mt-1.5 ml-1";

  return (
    <section id="booking" ref={ref} className="py-28 md:py-36 bg-[#FDF6F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#C9967A] mb-4">
            Онлайн-запись
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-[#2C1810] leading-tight mb-4">
            Запишитесь <em className="italic text-[#C9967A]">онлайн</em>
          </h2>
          <p className="font-sans text-base text-[#8B6E65] max-w-md mx-auto leading-relaxed">
            Выберите мастера, услугу и удобное время — за 60 секунд
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="bg-[#FFFAF8] rounded-3xl p-8 md:p-10 shadow-[0_8px_40px_rgba(201,150,122,0.12)]"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.1 }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-[#C9967A] to-[#D4AF8A] flex items-center justify-center"
                  >
                    <CheckIcon size={36} className="text-white" strokeWidth={2.5} />
                  </motion.div>
                  <div>
                    <h3 className="font-display text-3xl font-bold text-[#2C1810] mb-3">
                      Запись подтверждена!
                    </h3>
                    <p className="font-sans text-sm text-[#8B6E65] leading-relaxed max-w-xs">
                      Мы свяжемся с вами в течение 15 минут. Ждём вас в нашем салоне!
                    </p>
                  </div>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ service:"",master:"",name:"",phone:"",date:"",time:"" }); }}
                    className="font-sans text-sm text-[#C9967A] border-b border-[#C9967A]/40 hover:border-[#C9967A] transition-colors cursor-pointer bg-transparent"
                  >
                    Записаться ещё раз
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                >
                  {/* Service */}
                  <div className="sm:col-span-2">
                    <label className="font-sans text-[11px] tracking-[0.12em] uppercase text-[#8B6E65] mb-2 block">
                      Услуга *
                    </label>
                    <select value={form.service} onChange={set("service")} className={inputClass}>
                      <option value="">Выберите услугу</option>
                      {SERVICES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    {errors.service && <p className={errorClass}>{errors.service}</p>}
                  </div>

                  {/* Master */}
                  <div className="sm:col-span-2">
                    <label className="font-sans text-[11px] tracking-[0.12em] uppercase text-[#8B6E65] mb-2 block">
                      Мастер
                    </label>
                    <select value={form.master} onChange={set("master")} className={inputClass}>
                      <option value="">Любой мастер</option>
                      {MASTERS.map((m) => <option key={m}>{m}</option>)}
                    </select>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="font-sans text-[11px] tracking-[0.12em] uppercase text-[#8B6E65] mb-2 block">
                      Ваше имя *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={set("name")}
                      placeholder="Анастасия"
                      maxLength={60}
                      className={inputClass}
                    />
                    {errors.name && <p className={errorClass}>{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="font-sans text-[11px] tracking-[0.12em] uppercase text-[#8B6E65] mb-2 block">
                      Телефон *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={set("phone")}
                      placeholder="+7 (999) 000-00-00"
                      maxLength={20}
                      className={inputClass}
                    />
                    {errors.phone && <p className={errorClass}>{errors.phone}</p>}
                  </div>

                  {/* Date */}
                  <div>
                    <label className="font-sans text-[11px] tracking-[0.12em] uppercase text-[#8B6E65] mb-2 block">
                      Дата *
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      min={today}
                      onChange={set("date")}
                      className={inputClass}
                    />
                    {errors.date && <p className={errorClass}>{errors.date}</p>}
                  </div>

                  {/* Time */}
                  <div>
                    <label className="font-sans text-[11px] tracking-[0.12em] uppercase text-[#8B6E65] mb-2 block">
                      Время *
                    </label>
                    <select value={form.time} onChange={set("time")} className={inputClass}>
                      <option value="">Выберите время</option>
                      {TIMES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                    {errors.time && <p className={errorClass}>{errors.time}</p>}
                  </div>

                  {/* Submit */}
                  <div className="sm:col-span-2 mt-2">
                    <Button
                      type="submit"
                      size="lg"
                      disabled={loading || cooldown}
                      className="w-full"
                    >
                      {loading ? "Отправляем..." : "Подтвердить запись"}
                    </Button>
                    <p className="font-sans text-[11px] text-[#8B6E65]/60 text-center mt-4">
                      Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Perks */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col gap-10"
          >
            <div>
              <h3 className="font-display text-3xl font-bold text-[#2C1810] mb-8 leading-tight">
                Почему стоит
                <br />
                <em className="italic text-[#C9967A]">записаться сейчас</em>
              </h3>

              <div className="flex flex-col gap-5">
                {PERKS.map((perk, i) => (
                  <motion.div
                    key={perk}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#C9967A]/12 flex items-center justify-center mt-0.5">
                      <CheckCircle size={16} className="text-[#C9967A]" />
                    </div>
                    <p className="font-sans text-base text-[#2C1810] leading-relaxed">{perk}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-[#C9967A]/20" />

            {/* Contact block */}
            <div>
              <p className="font-sans text-[11px] tracking-[0.15em] uppercase text-[#8B6E65] mb-4">
                Или позвоните нам
              </p>
              <a
                href="tel:+74951234567"
                className="font-display text-4xl font-bold text-[#2C1810] hover:text-[#C9967A] transition-colors duration-300"
              >
                +7 (495) 123-45-67
              </a>
              <p className="font-sans text-sm text-[#8B6E65] mt-2">
                Ежедневно с 10:00 до 21:00
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
