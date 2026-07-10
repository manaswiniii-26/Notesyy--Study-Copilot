import { useNavigate, useParams } from "react-router-dom";
import { Layers } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import PickerCard from "../../components/PickerCard";
import { useLibrary } from "../../context/LibraryContext";

export default function SelectUnit() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const { getSubject, getFolders } = useLibrary();

  const subject = getSubject(subjectId);
  const folders = getFolders(subjectId);

  return (
    <div className="min-h-screen bg-[#FBFAFF]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 pb-16">
        <PageHeader title={subject?.name || "Subject"} subtitle="Choose a unit" />

        {folders.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 rounded-3xl border border-dashed border-ink-200">
            <p className="text-ink-400 text-sm max-w-xs">
              This subject doesn't have any folders yet. Add one from the Library first.
            </p>
            <button
              onClick={() => navigate(`/library/${subjectId}`)}
              className="mt-6 rounded-full bg-lavender-600 text-white text-sm font-medium px-5 py-2.5 hover:bg-lavender-700 transition-colors shadow-soft"
            >
              Go to Subject
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {folders.map((folder) => (
              <PickerCard
                key={folder.id}
                title={folder.name}
                icon={Layers}
                accent={subject?.accent}
                onClick={() => navigate(`/revision/${subjectId}/${folder.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
