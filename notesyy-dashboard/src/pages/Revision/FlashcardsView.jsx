import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import StudyLoadingScreen from "../../components/StudyLoadingScreen";
import { useLibrary } from "../../context/LibraryContext";
import { generateFlashcards } from "../../api/api";

export default function FlashcardsView() {
  const { subjectId, unitId } = useParams();
  const { getSubject, getFolder } = useLibrary();
  const subject = getSubject(subjectId);
  const unit = getFolder(subjectId, unitId);

  const [cards, setCards] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    let cancelled = false;
    generateFlashcards({ subject: subject?.name, unit: unit?.name })
      .then((data) => {
        if (!cancelled) setCards(data.flashcards || []);
      })
      .catch(() => {
        if (!cancelled) setError("Couldn't generate flashcards. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <StudyLoadingScreen />;

  const goTo = (next) => {
    setFlipped(false);
    setIndex(next);
  };

  return (
    <div className="min-h-screen bg-[#FBFAFF] flex flex-col">
      <div className="max-w-3xl w-full mx-auto px-6 sm:px-10">
        <PageHeader
          title="Flashcards"
          subtitle={subject && unit ? `${subject.name} · ${unit.name}` : undefined}
        />
      </div>

      {error && <p className="text-sm text-red-500 text-center">{error}</p>}

      {!error && cards && cards.length === 0 && (
        <p className="text-sm text-ink-400 text-center py-20">
          Couldn't generate any flashcards — try uploading more notes for this unit.
        </p>
      )}

      {!error && cards && cards.length > 0 && (
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-16">
          <p className="text-sm text-ink-400 mb-5">
            {index + 1} of {cards.length}
          </p>

          <div className="w-full max-w-md" style={{ perspective: 1200 }}>
            <motion.div
              onClick={() => setFlipped((f) => !f)}
              className="relative w-full h-64 cursor-pointer"
              style={{ transformStyle: "preserve-3d" }}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <div
                className="absolute inset-0 rounded-3xl bg-white border border-ink-100 shadow-soft flex items-center justify-center p-8 text-center"
                style={{ backfaceVisibility: "hidden" }}
              >
                <p className="font-display font-semibold text-ink-900 text-lg">{cards[index].front}</p>
              </div>
              <div
                className="absolute inset-0 rounded-3xl bg-lavender-600 flex items-center justify-center p-8 text-center"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <p className="font-medium text-white text-base">{cards[index].back}</p>
              </div>
            </motion.div>
          </div>

          <div className="flex items-center gap-2 text-ink-400 text-xs mt-4">
            <RotateCw size={13} strokeWidth={2} />
            Tap the card to flip
          </div>

          <div className="flex items-center gap-4 mt-8">
            <button
              onClick={() => goTo(Math.max(0, index - 1))}
              disabled={index === 0}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-ink-100 text-ink-500 shadow-soft hover:text-lavender-600 hover:border-lavender-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={18} strokeWidth={2} />
            </button>
            <button
              onClick={() => goTo(Math.min(cards.length - 1, index + 1))}
              disabled={index === cards.length - 1}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-lavender-600 text-white shadow-soft hover:bg-lavender-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
