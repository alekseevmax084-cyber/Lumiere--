interface StarRatingProps {
  rating?: number;
  max?: number;
  size?: "sm" | "md";
}

export default function StarRating({ rating = 5, max = 5, size = "sm" }: StarRatingProps) {
  const starSize = size === "sm" ? "text-base" : "text-xl";

  return (
    <div className={`flex gap-0.5 ${starSize}`} aria-label={`${rating} из ${max} звёзд`}>
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={i < rating ? "text-[#D4AF8A]" : "text-[#D4AF8A]/30"}>
          ★
        </span>
      ))}
    </div>
  );
}
