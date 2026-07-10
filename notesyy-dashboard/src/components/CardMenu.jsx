import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";

export default function CardMenu({ onRename, onDelete }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-center w-8 h-8 rounded-full text-ink-400 hover:text-ink-700 hover:bg-ink-50 transition-colors"
        aria-label="More options"
      >
        <MoreVertical size={16} strokeWidth={2} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -4, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-9 z-20 w-36 rounded-2xl bg-white border border-ink-100 shadow-glow p-1.5"
            >
              {onRename && (
                <button
                  onClick={() => {
                    setOpen(false);
                    onRename();
                  }}
                  className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-xl text-sm text-ink-700 hover:bg-lavender-50 hover:text-lavender-700 transition-colors"
                >
                  <Pencil size={14} strokeWidth={2} />
                  Rename
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => {
                    setOpen(false);
                    onDelete();
                  }}
                  className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={14} strokeWidth={2} />
                  Delete
                </button>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
