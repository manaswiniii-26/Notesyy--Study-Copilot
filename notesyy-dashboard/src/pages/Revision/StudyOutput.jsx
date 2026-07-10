import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Bookmark, FileDown, HelpCircle, Layers, FileText } from "lucide-react";
import StudyLoadingScreen from "../../components/StudyLoadingScreen";
import { studyModes } from "../../data/studyModes";
import { generateStudyGuide } from "../../api/api";
import { useLibrary } from "../../context/LibraryContext";

// Matches the backend's fallback string when no matching notes were found for
// this subject/unit, so we can show a helpful empty state instead of
// rendering that fallback as if it were real generated content.
const NO_NOTES_PATTERN = /couldn't find this in your uploaded notes/i;

const markdownComponents = {
  h1: (props) => <h1 className="font-display font-semibold text-3xl text-ink-900 mt-10 mb-4" {...props} />,
  h2: (props) => <h2 className="font-display font-semibold text-2xl text-ink-900 mt-9 mb-3" {...props} />,
  h3: (props) => <h3 className="font-display font-semibold text-xl text-ink-900 mt-7 mb-2" {...props} />,
  p: (props) => <p className="text-ink-700 leading-relaxed mb-4" {...props} />,
  ul: (props) => <ul className="list-disc pl-6 space-y-2 text-ink-700 mb-5" {...props} />,
  ol: (props) => <ol className="list-decimal pl-6 space-y-2 text-ink-700 mb-5" {...props} />,
  li: (props) => <li className="leading-relaxed" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink-900" {...props} />,
  a: (props) => (
    <a className="text-lavender-600 underline underline-offset-2 hover:text-lavender-700" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="border-l-4 border-lavender-300 bg-lavender-50 rounded-r-2xl px-5 py-3 my-5 text-ink-700 italic"
      {...props}
    />
  ),
  code: ({ inline, className, children, ...props }) =>
    inline ? (
      <code className="bg-lavender-50 text-lavender-700 rounded-md px-1.5 py-0.5 text-sm font-mono" {...props}>
        {children}
      </code>
    ) : (
      <code className="block" {...props}>
        {children}
      </code>
    ),
  pre: (props) => (
    <pre className="bg-ink-900 text-ink-100 rounded-2xl p-5 overflow-x-auto text-sm font-mono mb-6 shadow-soft" {...props} />
  ),
  table: (props) => (
    <div className="overflow-x-auto mb-6 rounded-2xl border border-ink-100 shadow-soft">
      <table className="w-full text-sm text-left border-collapse" {...props} />
    </div>
  ),
  thead: (props) => <thead className="bg-lavender-50" {...props} />,
  th: (props) => (
    <th className="px-4 py-3 font-display font-semibold text-ink-900 border-b border-ink-100" {...props} />
  ),
  td: (props) => <td className="px-4 py-3 text-ink-700 border-b border-ink-100" {...props} />,
  hr: (props) => <hr className="border-ink-100 my-8" {...props} />,
};

export default function StudyOutput() {
  const { subjectId, unitId, modeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { getSubject, getFolder } = useLibrary();

  const subject = getSubject(subjectId);
  const unit = getFolder(subjectId, unitId);
  const mode = studyModes.find((m) => m.id === modeId);

  const [content, setContent] = useState(location.state?.content || null);
  const [loading, setLoading] = useState(!location.state?.content);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (content) return;
    let cancelled = false;

    setLoading(true);
    setError(null);

    generateStudyGuide({ subject: subject?.name, unit: unit?.name, studyMode: modeId })
      .then((data) => {
        if (!cancelled) setContent(data.content);
      })
      .catch(() => {
        if (!cancelled) setError("Couldn't load your study notes. Please try again.");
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

  if (error) {
    return (
      <div className="min-h-screen bg-[#FBFAFF] flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <p className="text-ink-700 font-medium mb-4">{error}</p>
          <button
            onClick={() => navigate(-1)}
            className="rounded-full bg-lavender-600 text-white text-sm font-medium px-5 py-2.5 hover:bg-lavender-700 transition-colors"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  const hasNoNotes = content && NO_NOTES_PATTERN.test(content);

  const actionButtons = [
    { id: "save", label: "Save Notes", icon: Bookmark, onClick: () => console.log("Save Notes clicked") },
    { id: "export", label: "Export PDF", icon: FileDown, onClick: () => console.log("Export PDF clicked") },
    {
      id: "quiz",
      label: "Generate Quiz",
      icon: HelpCircle,
      onClick: () => navigate(`/revision/${subjectId}/${unitId}/quiz`),
    },
    {
      id: "flashcards",
      label: "Create Flashcards",
      icon: Layers,
      onClick: () => navigate(`/revision/${subjectId}/${unitId}/flashcards`),
    },
  ];

  return (
    <div className="min-h-screen bg-[#FBFAFF]">
      <div className="sticky top-0 z-10 bg-[#FBFAFF]/85 backdrop-blur-md border-b border-ink-100">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-ink-100 text-ink-500 shadow-soft hover:text-lavender-600 hover:border-lavender-200 transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft size={17} strokeWidth={2} />
            </button>

            <div className="flex items-center gap-3 flex-wrap">
              {mode && (
                <span
                  className="text-xs font-medium px-3 py-1.5 rounded-full"
                  style={{ backgroundColor: mode.accent.bg, color: mode.accent.text }}
                >
                  {mode.title}
                </span>
              )}
              <span className="text-ink-300">/</span>
              <span className="text-ink-700 text-sm font-medium">{subject?.name || "Subject"}</span>
              <span className="text-ink-300">/</span>
              <span className="text-ink-500 text-sm">{unit?.name || "Unit"}</span>
            </div>
          </div>

          {!hasNoNotes && (
            <div className="flex items-center gap-2 flex-wrap">
              {actionButtons.map(({ id, label, icon: Icon, onClick }) => (
                <button
                  key={id}
                  onClick={onClick}
                  className="flex items-center gap-1.5 rounded-full bg-white border border-ink-100 text-ink-700 text-xs font-medium px-4 py-2 hover:border-lavender-300 hover:text-lavender-600 transition-colors shadow-soft"
                >
                  <Icon size={14} strokeWidth={2} />
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {hasNoNotes ? (
        <div className="max-w-3xl mx-auto px-6 sm:px-10 py-20 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-lavender-50 text-lavender-600 flex items-center justify-center mb-5">
            <FileText size={24} strokeWidth={2} />
          </div>
          <h3 className="font-display font-semibold text-ink-900 text-lg">
            No notes found for {unit?.name || "this unit"}
          </h3>
          <p className="text-ink-400 text-sm mt-1.5 max-w-sm">
            Upload some files to this folder in the Library, then try generating again.
          </p>
          <button
            onClick={() => navigate(`/library/${subjectId}/${unitId}`)}
            className="mt-6 rounded-full bg-lavender-600 text-white text-sm font-medium px-5 py-2.5 hover:bg-lavender-700 transition-colors shadow-soft"
          >
            Upload Files
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto px-6 sm:px-10 py-12">
          <article>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {content}
            </ReactMarkdown>
          </article>
        </div>
      )}
    </div>
  );
}
