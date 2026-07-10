import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./components/SplashScreen";
import HomeDashboard from "./components/HomeDashboard";
import { LibraryProvider } from "./context/LibraryContext";
import LibrarySubjects from "./pages/Library/LibrarySubjects";
import SubjectFolders from "./pages/Library/SubjectFolders";
import FolderFiles from "./pages/Library/FolderFiles";
import SelectSubject from "./pages/Revision/SelectSubject";
import SelectUnit from "./pages/Revision/SelectUnit";
import StudyModes from "./pages/Revision/StudyModes";
import StudyOutput from "./pages/Revision/StudyOutput";
import QuizView from "./pages/Revision/QuizView";
import FlashcardsView from "./pages/Revision/FlashcardsView";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LibraryProvider>
      <BrowserRouter>
        <AnimatePresence>{showSplash && <SplashScreen />}</AnimatePresence>
        {!showSplash && (
          <Routes>
            <Route path="/" element={<HomeDashboard />} />
            <Route path="/library" element={<LibrarySubjects />} />
            <Route path="/library/:subjectId" element={<SubjectFolders />} />
            <Route path="/library/:subjectId/:folderId" element={<FolderFiles />} />
            <Route path="/revision" element={<SelectSubject />} />
            <Route path="/revision/:subjectId" element={<SelectUnit />} />
            <Route path="/revision/:subjectId/:unitId" element={<StudyModes />} />
            <Route path="/revision/:subjectId/:unitId/:modeId" element={<StudyOutput />} />
            <Route path="/revision/:subjectId/:unitId/quiz" element={<QuizView />} />
            <Route path="/revision/:subjectId/:unitId/flashcards" element={<FlashcardsView />} />
          </Routes>
        )}
      </BrowserRouter>
    </LibraryProvider>
  );
}
