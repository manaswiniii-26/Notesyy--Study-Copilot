import { motion } from "framer-motion";
import Header from "./Header";
import QuickActions from "./QuickActions";

export default function HomeDashboard() {
  return (
    <motion.div
      className="min-h-screen bg-[#FBFAFF]"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 pb-16">
        <Header />
        <QuickActions />
      </div>
    </motion.div>
  );
}
