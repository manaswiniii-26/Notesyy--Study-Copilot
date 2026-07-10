import { Search, Bell } from "lucide-react";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="flex items-center justify-between py-8">
      <Logo size="md" />

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 rounded-full bg-white border border-ink-100 px-4 py-2.5 text-ink-400 shadow-soft w-64">
          <Search size={16} strokeWidth={2} />
          <span className="text-sm">Search notes...</span>
        </div>

        <button
          className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-ink-100 text-ink-500 shadow-soft hover:text-lavender-600 hover:border-lavender-200 transition-colors"
          aria-label="Notifications"
        >
          <Bell size={17} strokeWidth={2} />
        </button>

        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-display font-medium"
          style={{ background: "linear-gradient(145deg, #AC97EA 0%, #7259C9 100%)" }}
        >
          R
        </div>
      </div>
    </header>
  );
}
