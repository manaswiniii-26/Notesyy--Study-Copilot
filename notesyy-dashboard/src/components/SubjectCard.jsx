import { motion } from "framer-motion";
import { Folder, FileText } from "lucide-react";
import CardMenu from "./CardMenu";

export default function SubjectCard({ subject, onClick, onRename, onDelete }) {
  const { name, files, lastUpdated, accent } = subject;

  return (
    <motion.div
      onClick={onClick}
      className="relative rounded-3xl bg-white border border-ink-100 p-6 shadow-soft cursor-pointer"
      whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(91, 70, 165, 0.14)" }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      {(onRename || onDelete) && (
        <div className="absolute top-4 right-4">
          <CardMenu onRename={onRename} onDelete={onDelete} />
        </div>
      )}

      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
        style={{ backgroundColor: accent.bg, color: accent.text }}
      >
        <Folder size={22} strokeWidth={2} />
      </div>

      <h3 className="font-display font-semibold text-ink-900 text-lg pr-6">{name}</h3>

      <div className="flex items-center justify-between mt-4 text-xs text-ink-400">
        <span className="flex items-center gap-1.5">
          <FileText size={13} strokeWidth={2} />
          {files} files
        </span>
        <span>Updated {lastUpdated}</span>
      </div>
    </motion.div>
  );
}
