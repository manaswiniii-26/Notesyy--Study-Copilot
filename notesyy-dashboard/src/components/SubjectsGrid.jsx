import { Plus } from "lucide-react";
import SubjectCard from "./SubjectCard";

export default function SubjectsGrid({
  subjects,
  title = "Your Subjects",
  onSelectSubject,
  onCreateNew,
  onRenameSubject,
  onDeleteSubject,
}) {
  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-semibold text-ink-900 text-xl">{title}</h2>
        {onCreateNew && (
          <button
            onClick={onCreateNew}
            className="flex items-center gap-2 rounded-full bg-lavender-600 text-white text-sm font-medium px-5 py-2.5 hover:bg-lavender-700 transition-colors shadow-soft"
          >
            <Plus size={16} strokeWidth={2.5} />
            Create New Subject
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {subjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            subject={subject}
            onClick={() => onSelectSubject?.(subject)}
            onRename={onRenameSubject ? () => onRenameSubject(subject) : undefined}
            onDelete={onDeleteSubject ? () => onDeleteSubject(subject) : undefined}
          />
        ))}
      </div>
    </section>
  );
}
