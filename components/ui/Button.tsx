"use client";

import { motion } from "framer-motion";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full font-sans font-medium transition-all duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed";

  const sizes = {
    sm: "px-5 py-2 text-xs tracking-[0.15em] uppercase",
    md: "px-7 py-3 text-xs tracking-[0.15em] uppercase",
    lg: "px-9 py-4 text-sm tracking-[0.15em] uppercase",
  };

  const variants = {
    primary:
      "bg-[#C9967A] text-[#FFFAF8] hover:bg-[#b8866a] shadow-[0_4px_20px_rgba(201,150,122,0.35)] hover:shadow-[0_6px_28px_rgba(201,150,122,0.5)]",
    ghost:
      "bg-transparent text-[#2C1810] border border-[#2C1810]/30 hover:border-[#C9967A] hover:text-[#C9967A]",
    outline:
      "bg-transparent text-[#C9967A] border border-[#C9967A]/50 hover:bg-[#C9967A] hover:text-white",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}
