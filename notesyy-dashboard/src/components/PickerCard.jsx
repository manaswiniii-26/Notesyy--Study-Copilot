import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function PickerCard({
  title,
  subtitle,
  icon: Icon,
  accent,
  onClick,
  size = "md",
  featured = false,
}) {
  const isLarge = size === "lg";

  return (
    <motion.button
      onClick={onClick}
      className={`relative w-full text-left rounded-3xl shadow-soft ${isLarge ? "p-8" : "p-6"} ${
        featured
          ? "bg-gradient-to-br from-lavender-500 to-lavender-700 border border-lavender-600"
          : "bg-white border border-ink-100"
      }`}
      whileHover={{
        y: -5,
        boxShadow: featured
          ? "0 20px 50px rgba(114, 89, 201, 0.35)"
          : "0 16px 40px rgba(91, 70, 165, 0.14)",
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      {featured && (
        <span className="absolute top-5 right-5 flex items-center gap-1 text-[11px] font-medium bg-white/20 text-white px-2.5 py-1 rounded-full backdrop-blur-sm">
          <Sparkles size={11} strokeWidth={2} />
          Flagship
        </span>
      )}

      {Icon && (
        <div
          className={`flex items-center justify-center rounded-2xl mb-5 ${
            isLarge ? "w-14 h-14" : "w-11 h-11"
          }`}
          style={
            featured
              ? { backgroundColor: "rgba(255, 255, 255, 0.18)", color: "#FFFFFF" }
              : { backgroundColor: accent?.bg || "#F0ECFC", color: accent?.text || "#7259C9" }
          }
        >
          <Icon size={isLarge ? 24 : 20} strokeWidth={2} />
        </div>
      )}

      <h3
        className={`font-display font-semibold ${isLarge ? "text-xl" : "text-lg"} ${
          featured ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h3>
      {subtitle && (
        <p className={`text-sm mt-1 ${featured ? "text-white/80" : "text-ink-400"}`}>{subtitle}</p>
      )}
    </motion.button>
  );
}
