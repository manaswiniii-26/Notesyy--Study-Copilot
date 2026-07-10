import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Logo from "./Logo";

export default function PageHeader({ title, subtitle, onBack }) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between py-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onBack || (() => navigate(-1))}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-ink-100 text-ink-500 shadow-soft hover:text-lavender-600 hover:border-lavender-200 transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft size={17} strokeWidth={2} />
        </button>
        <div>
          <h1 className="font-display font-semibold text-ink-900 text-xl leading-tight">
            {title}
          </h1>
          {subtitle && <p className="text-ink-400 text-sm mt-0.5">{subtitle}</p>}
        </div>
      </div>

      <Logo size="sm" />
    </div>
  );
}
