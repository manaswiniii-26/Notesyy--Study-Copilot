import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import PageHeader from "../../components/PageHeader";
import PickerCard from "../../components/PickerCard";
import StudyLoadingScreen from "../../components/StudyLoadingScreen";
import { studyModes } from "../../data/studyModes";
import { generateStudyGuide } from "../../api/api";
import { useLibrary } from "../../context/LibraryContext";

export default function StudyModes() {
  const { subjectId, unitId } = useParams();
  const navigate = useNavigate();
  const { getSubject, getFolder } = useLibrary();

  const subject = getSubject(subjectId);
  const unit = getFolder(subjectId, unitId);

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const handleSelect = async (mode) => {
    setError(null);
    setIsGenerating(true);
    try {
      const data = await generateStudyGuide({
        subject: subject?.name,
        unit: unit?.name,
        studyMode: mode.id,
      });
      navigate(`/revision/${subjectId}/${unitId}/${mode.id}`, {
        state: { content: data.content },
      });
    } catch (err) {
      setError("Couldn't generate your notes. Please try again.");
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFAFF]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 pb-16">
        <PageHeader
          title="Choose Study Mode"
          subtitle={
            subject && unit ? `${subject.name} · ${unit.name}` : "How would you like to study this unit?"
          }
        />

        {error && <p className="text-sm text-red-500 mb-5">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {studyModes.map((mode) => (
            <PickerCard
              key={mode.id}
              title={mode.title}
              subtitle={mode.description}
              icon={mode.icon}
              accent={mode.accent}
              featured={mode.featured}
              onClick={() => handleSelect(mode)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>{isGenerating && <StudyLoadingScreen />}</AnimatePresence>
    </div>
  );
}
