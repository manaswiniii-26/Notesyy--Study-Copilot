import { motion } from "framer-motion";
import Logo from "./Logo";

export default function SplashScreen() {
  return (
    <motion.div
      key="splash"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#FBFAFF] overflow-hidden"
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
    >
      {/* ambient lavender glow, the one intentional flourish on this screen */}
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: 480,
          height: 480,
          background:
            "radial-gradient(circle, rgba(172,151,234,0.35) 0%, rgba(172,151,234,0) 70%)",
        }}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [0.6, 1.15, 1], opacity: [0, 1, 0.8] }}
        transition={{ duration: 2, ease: "easeOut" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 1.6, repeat: 1, ease: "easeInOut", delay: 0.3 }}
        >
          <Logo size="lg" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
