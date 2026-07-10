import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Logo from "./Logo";

const tips = [
  "Reviewing concepts right after learning them improves recall significantly.",
  "Teaching a topic to someone else is one of the fastest ways to master it.",
  "Short, frequent revision sessions beat long cramming sessions.",
  "Diagrams and visuals help you remember complex relationships faster.",
  "Solving problems yourself sticks better than just reading solutions.",
];

export default function StudyLoadingScreen() {
  const [tipIndex, setTipIndex] = useState(0);
  const [progress, setProgress] = useState(8);

  useEffect(() => {
    const tipTimer = setInterval(() => {
      setTipIndex((i) => (i + 1) % tips.length);
    }, 2600);

    const progressTimer = setInterval(() => {
      setProgress((p) => (p >= 92 ? p : p + Math.random() * 10));
    }, 500);

    return () => {
      clearInterval(tipTimer);
      clearInterval(progressTimer);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#FBFAFF] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: 420,
          height: 420,
          background: "radial-gradient(circle, rgba(172,151,234,0.3) 0%, rgba(172,151,234,0) 70%)",
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative flex flex-col items-center gap-8 px-6 text-center w-full max-w-sm">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Logo size="lg" />
        </motion.div>

        <div>
          <h2 className="font-display font-semibold text-ink-900 text-lg">
            Generating your personalized study material...
          </h2>
          <p className="text-ink-400 text-sm mt-1.5">This may take a few seconds.</p>
        </div>

        <div className="w-full">
          <div className="h-1.5 w-full rounded-full bg-ink-100 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-lavender-400 to-lavender-600"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        <motion.p
          key={tipIndex}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4 }}
          className="text-ink-500 text-sm italic"
        >
          {tips[tipIndex]}
        </motion.p>
      </div>
    </motion.div>
  );
}
