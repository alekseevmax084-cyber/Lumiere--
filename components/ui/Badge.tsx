import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "gold" | "dark";
  className?: string;
}

export default function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const variants = {
    default:
      "bg-[#F9EDE8] text-[#8B6E65] border border-[#C9967A]/30",
    gold:
      "bg-transparent text-[#D4AF8A] border border-[#D4AF8A]/60",
    dark:
      "bg-[#FFFAF8]/10 text-[#FFFAF8] border border-[#D4AF8A]/50",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-sans font-medium tracking-[0.15em] uppercase ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
