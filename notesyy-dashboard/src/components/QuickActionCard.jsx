import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function QuickActionCard({ title, subtitle, icon: Icon, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      className="group relative text-left rounded-3xl bg-white border border-ink-100 p-6 shadow-soft overflow-hidden"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <div className="flex items-start justify-between">
        <div
          className="flex items-center justify-center w-11 h-11 rounded-2xl bg-lavender-50 text-lavender-600 group-hover:bg-lavender-500 group-hover:text-white transition-colors duration-300"
        >
          <Icon size={20} strokeWidth={2} />
        </div>
        <ArrowUpRight
          size={18}
          className="text-ink-300 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300"
        />
      </div>

      <h3 className="font-display font-semibold text-ink-900 text-lg mt-5">{title}</h3>
      <p className="text-ink-400 text-sm mt-1">{subtitle}</p>

      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-lavender-400 to-lavender-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
    </motion.button>
  );
}
