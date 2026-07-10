import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "notesyy_library";

const DEFAULT_FOLDERS = ["Unit 1", "Unit 2", "Assignments", "Reference Material"];

const ACCENT_POOL = [
  { bg: "#F0ECFC", text: "#7259C9" },
  { bg: "#EAF0FE", text: "#4C6FDE" },
  { bg: "#FCEEF7", text: "#C24E9C" },
  { bg: "#EAFAF4", text: "#2E9E76" },
  { bg: "#FFF4E5", text: "#C2790E" },
];

const LibraryContext = createContext(null);

function loadLibrary() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function formatRelativeTime(timestamp) {
  const diff = Date.now() - timestamp;
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diff < minute) return "Just now";
  if (diff < hour) return `${Math.max(1, Math.floor(diff / minute))} min ago`;
  if (diff < day) return `${Math.floor(diff / hour)} hr ago`;
  return `${Math.floor(diff / day)}d ago`;
}

export function LibraryProvider({ children }) {
  const [subjects, setSubjects] = useState(loadLibrary);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
  }, [subjects]);

  const addSubject = (name) => {
    const accent = ACCENT_POOL[subjects.length % ACCENT_POOL.length];
    const newSubject = {
      id: `subject-${Date.now()}`,
      name,
      accent,
      updatedAt: Date.now(),
      folders: DEFAULT_FOLDERS.map((folderName, i) => ({
        id: `folder-${Date.now()}-${i}`,
        name: folderName,
        files: [],
      })),
    };
    setSubjects((prev) => [...prev, newSubject]);
    return newSubject;
  };

  const getSubject = (subjectId) => subjects.find((s) => s.id === subjectId);
  const getFolders = (subjectId) => getSubject(subjectId)?.folders || [];
  const getFolder = (subjectId, folderId) =>
    getFolders(subjectId).find((f) => f.id === folderId);

  const renameSubject = (subjectId, name) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === subjectId ? { ...s, name, updatedAt: Date.now() } : s))
    );
  };

  const deleteSubject = (subjectId) => {
    setSubjects((prev) => prev.filter((s) => s.id !== subjectId));
  };

  const addFolder = (subjectId, name) => {
    setSubjects((prev) =>
      prev.map((subject) =>
        subject.id === subjectId
          ? {
              ...subject,
              folders: [...subject.folders, { id: `folder-${Date.now()}`, name, files: [] }],
            }
          : subject
      )
    );
  };

  const renameFolder = (subjectId, folderId, name) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? { ...s, folders: s.folders.map((f) => (f.id === folderId ? { ...f, name } : f)) }
          : s
      )
    );
  };

  const deleteFolder = (subjectId, folderId) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId ? { ...s, folders: s.folders.filter((f) => f.id !== folderId) } : s
      )
    );
  };

  // Adds a file into a folder matched by name, creating the folder first if it doesn't exist yet.
  const addFile = (subjectId, folderName, fileName) => {
    setSubjects((prev) =>
      prev.map((subject) => {
        if (subject.id !== subjectId) return subject;

        const newFile = { id: `file-${Date.now()}`, name: fileName, uploadedAt: Date.now() };
        const existingFolder = subject.folders.find(
          (f) => f.name.toLowerCase() === folderName.toLowerCase()
        );

        const folders = existingFolder
          ? subject.folders.map((f) =>
              f.id === existingFolder.id ? { ...f, files: [...f.files, newFile] } : f
            )
          : [...subject.folders, { id: `folder-${Date.now()}`, name: folderName, files: [newFile] }];

        return { ...subject, folders, updatedAt: Date.now() };
      })
    );
  };

  const renameFile = (subjectId, folderId, fileId, name) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              folders: s.folders.map((f) =>
                f.id === folderId
                  ? { ...f, files: f.files.map((file) => (file.id === fileId ? { ...file, name } : file)) }
                  : f
              ),
            }
          : s
      )
    );
  };

  const deleteFile = (subjectId, folderId, fileId) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              folders: s.folders.map((f) =>
                f.id === folderId ? { ...f, files: f.files.filter((file) => file.id !== fileId) } : f
              ),
            }
          : s
      )
    );
  };

  const value = {
    subjects,
    addSubject,
    getSubject,
    renameSubject,
    deleteSubject,
    getFolders,
    getFolder,
    addFolder,
    renameFolder,
    deleteFolder,
    addFile,
    renameFile,
    deleteFile,
  };

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error("useLibrary must be used within a LibraryProvider");
  return ctx;
}
