import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import SubjectsGrid from "../../components/SubjectsGrid";
import CreateItemModal from "../../components/CreateItemModal";
import { useLibrary, formatRelativeTime } from "../../context/LibraryContext";

export default function LibrarySubjects() {
  const navigate = useNavigate();
  const { subjects, addSubject, renameSubject, deleteSubject } = useLibrary();
  const [modalOpen, setModalOpen] = useState(false);
  const [renameTarget, setRenameTarget] = useState(null); // null = creating a new subject

  const cards = subjects.map((subject) => ({
    id: subject.id,
    name: subject.name,
    accent: subject.accent,
    files: subject.folders.reduce((sum, f) => sum + f.files.length, 0),
    lastUpdated: formatRelativeTime(subject.updatedAt),
  }));

  const openCreate = () => {
    setRenameTarget(null);
    setModalOpen(true);
  };

  const openRename = (subject) => {
    setRenameTarget(subject);
    setModalOpen(true);
  };

  const handleSubmit = (name) => {
    if (renameTarget) {
      renameSubject(renameTarget.id, name);
    } else {
      addSubject(name);
    }
    setModalOpen(false);
  };

  const handleDelete = (subject) => {
    if (window.confirm(`Delete "${subject.name}" and everything inside it? This can't be undone.`)) {
      deleteSubject(subject.id);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFAFF]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 pb-16">
        <PageHeader title="Library" subtitle="All your subjects, in one place" />

        {cards.length === 0 ? (
          <EmptyState onCreate={openCreate} />
        ) : (
          <SubjectsGrid
            subjects={cards}
            onSelectSubject={(subject) => navigate(`/library/${subject.id}`)}
            onCreateNew={openCreate}
            onRenameSubject={openRename}
            onDeleteSubject={handleDelete}
          />
        )}
      </div>

      <CreateItemModal
        open={modalOpen}
        title={renameTarget ? "Rename Subject" : "Create New Subject"}
        placeholder="e.g. Operating Systems"
        initialValue={renameTarget?.name || ""}
        submitLabel={renameTarget ? "Save" : "Create"}
        onClose={() => setModalOpen(false)}
        onCreate={handleSubmit}
      />
    </div>
  );
}

function EmptyState({ onCreate }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 rounded-3xl border border-dashed border-ink-200">
      <div className="w-14 h-14 rounded-2xl bg-lavender-50 text-lavender-600 flex items-center justify-center mb-5">
        <BookOpen size={24} strokeWidth={2} />
      </div>
      <h3 className="font-display font-semibold text-ink-900 text-lg">No subjects yet</h3>
      <p className="text-ink-400 text-sm mt-1.5 max-w-xs">
        Create your first subject to start organizing notes, files, and revision material.
      </p>
      <button
        onClick={onCreate}
        className="mt-6 rounded-full bg-lavender-600 text-white text-sm font-medium px-5 py-2.5 hover:bg-lavender-700 transition-colors shadow-soft"
      >
        Create New Subject
      </button>
    </div>
  );
}
