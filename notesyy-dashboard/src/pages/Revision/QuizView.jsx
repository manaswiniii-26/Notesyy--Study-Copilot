import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Check, X } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import StudyLoadingScreen from "../../components/StudyLoadingScreen";
import { useLibrary } from "../../context/LibraryContext";
import { generateQuiz } from "../../api/api";

export default function QuizView() {
  const { subjectId, unitId } = useParams();
  const { getSubject, getFolder } = useLibrary();
  const subject = getSubject(subjectId);
  const unit = getFolder(subjectId, unitId);

  const [questions, setQuestions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    let cancelled = false;
    generateQuiz({ subject: subject?.name, unit: unit?.name })
      .then((data) => {
        if (!cancelled) setQuestions(data.questions || []);
      })
      .catch(() => {
        if (!cancelled) setError("Couldn't generate a quiz. Please try again.");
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

  const score = Object.entries(answers).filter(([i, opt]) => opt === questions?.[i]?.answer).length;

  return (
    <div className="min-h-screen bg-[#FBFAFF]">
      <div className="max-w-3xl mx-auto px-6 sm:px-10 pb-16">
        <PageHeader title="Quiz" subtitle={subject && unit ? `${subject.name} · ${unit.name}` : undefined} />

        {error && <p className="text-sm text-red-500 mb-5">{error}</p>}

        {!error && questions && questions.length === 0 && (
          <p className="text-sm text-ink-400 text-center py-20">
            Couldn't generate any questions — try uploading more notes for this unit.
          </p>
        )}

        {!error && questions && questions.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-ink-500">
                {Object.keys(answers).length} of {questions.length} answered
              </p>
              <span className="text-sm font-medium text-lavender-600">
                Score: {score}/{questions.length}
              </span>
            </div>

            <div className="space-y-5">
              {questions.map((q, i) => (
                <div key={i} className="rounded-3xl bg-white border border-ink-100 p-6 shadow-soft">
                  <p className="font-display font-semibold text-ink-900 mb-4">
                    {i + 1}. {q.question}
                  </p>
                  <div className="space-y-2">
                    {q.options?.map((option) => {
                      const selected = answers[i] === option;
                      const isCorrect = option === q.answer;
                      const showResult = answers[i] !== undefined;

                      return (
                        <button
                          key={option}
                          onClick={() => setAnswers((prev) => ({ ...prev, [i]: option }))}
                          disabled={showResult}
                          className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-2xl border text-sm transition-colors ${
                            showResult && isCorrect
                              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                              : showResult && selected && !isCorrect
                              ? "bg-red-50 border-red-200 text-red-600"
                              : "bg-white border-ink-100 text-ink-700 hover:border-lavender-300"
                          }`}
                        >
                          {option}
                          {showResult && isCorrect && <Check size={15} strokeWidth={2.5} />}
                          {showResult && selected && !isCorrect && <X size={15} strokeWidth={2.5} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
