import { useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import PickerCard from "../../components/PickerCard";
import { useLibrary } from "../../context/LibraryContext";

export default function SelectSubject() {
  const navigate = useNavigate();
  const { subjects } = useLibrary();

  return (
    <div className="min-h-screen bg-[#FBFAFF]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 pb-16">
        <PageHeader title="Revision" subtitle="Choose a subject to begin" />

        {subjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 rounded-3xl border border-dashed border-ink-200">
            <p className="text-ink-400 text-sm max-w-xs">
              You don't have any subjects yet. Add one from the Library first.
            </p>
            <button
              onClick={() => navigate("/library")}
              className="mt-6 rounded-full bg-lavender-600 text-white text-sm font-medium px-5 py-2.5 hover:bg-lavender-700 transition-colors shadow-soft"
            >
              Go to Library
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {subjects.map((subject) => (
              <PickerCard
                key={subject.id}
                title={subject.name}
                icon={BookOpen}
                accent={subject.accent}
                onClick={() => navigate(`/revision/${subject.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
