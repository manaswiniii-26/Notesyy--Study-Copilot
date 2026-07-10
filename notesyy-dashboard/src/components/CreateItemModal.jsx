import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function CreateItemModal({
  open,
  title,
  placeholder,
  initialValue = "",
  submitLabel = "Create",
  onClose,
  onCreate,
}) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    if (open) setValue(initialValue);
  }, [open, initialValue]);

  const handleCreate = () => {
    if (!value.trim()) return;
    onCreate(value.trim());
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-ink-900/30 backdrop-blur-sm px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-glow"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display font-semibold text-ink-900 text-lg">{title}</h3>
              <button
                onClick={onClose}
                className="text-ink-400 hover:text-ink-700 transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <input
              autoFocus
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              placeholder={placeholder}
              className="w-full rounded-2xl border border-ink-100 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-300 outline-none focus:border-lavender-400 transition-colors"
            />

            <button
              onClick={handleCreate}
              className="w-full mt-4 py-2.5 rounded-2xl bg-lavender-600 text-white text-sm font-medium hover:bg-lavender-700 transition-colors"
            >
              {submitLabel}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
