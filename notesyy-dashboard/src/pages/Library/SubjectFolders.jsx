import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Folder, Upload, Plus, FileText } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import CreateItemModal from "../../components/CreateItemModal";
import UploadFilesModal from "../../components/UploadFilesModal";
import CardMenu from "../../components/CardMenu";
import { useLibrary } from "../../context/LibraryContext";

export default function SubjectFolders() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const { getSubject, getFolders, addFolder, renameFolder, deleteFolder, addFile } = useLibrary();

  const subject = getSubject(subjectId);
  const folders = getFolders(subjectId);

  const [folderModalOpen, setFolderModalOpen] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [renameTarget, setRenameTarget] = useState(null); // null = creating a new folder

  const openCreateFolder = () => {
    setRenameTarget(null);
    setFolderModalOpen(true);
  };

  const openRenameFolder = (folder) => {
    setRenameTarget(folder);
    setFolderModalOpen(true);
  };

  const handleFolderSubmit = (name) => {
    if (renameTarget) {
      renameFolder(subjectId, renameTarget.id, name);
    } else {
      addFolder(subjectId, name);
    }
    setFolderModalOpen(false);
  };

  const handleDeleteFolder = (folder) => {
    if (window.confirm(`Delete "${folder.name}" and all files inside it? This can't be undone.`)) {
      deleteFolder(subjectId, folder.id);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFAFF]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 pb-16">
        <PageHeader title={subject?.name || "Subject"} subtitle="Folders" />

        <div className="flex items-center justify-end gap-3 mb-5">
          <button
            onClick={openCreateFolder}
            className="flex items-center gap-2 rounded-full bg-white border border-ink-100 text-ink-700 text-sm font-medium px-5 py-2.5 hover:border-lavender-300 hover:text-lavender-600 transition-colors shadow-soft"
          >
            <Plus size={16} strokeWidth={2.5} />
            New Folder
          </button>
          <button
            onClick={() => setUploadModalOpen(true)}
            className="flex items-center gap-2 rounded-full bg-lavender-600 text-white text-sm font-medium px-5 py-2.5 hover:bg-lavender-700 transition-colors shadow-soft"
          >
            <Upload size={16} strokeWidth={2.5} />
            Upload Files
          </button>
        </div>

        {folders.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 rounded-3xl border border-dashed border-ink-200">
            <p className="text-ink-400 text-sm">No folders yet. Create one to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {folders.map((folder) => (
              <motion.div
                key={folder.id}
                onClick={() => navigate(`/library/${subjectId}/${folder.id}`)}
                className="relative rounded-3xl bg-white border border-ink-100 p-6 shadow-soft cursor-pointer"
                whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(91, 70, 165, 0.14)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <div className="absolute top-4 right-4">
                  <CardMenu
                    onRename={() => openRenameFolder(folder)}
                    onDelete={() => handleDeleteFolder(folder)}
                  />
                </div>

                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 bg-lavender-50 text-lavender-600">
                  <Folder size={22} strokeWidth={2} />
                </div>
                <h3 className="font-display font-semibold text-ink-900 text-base pr-6">{folder.name}</h3>
                <div className="flex items-center gap-1.5 text-ink-400 text-xs mt-3">
                  <FileText size={13} strokeWidth={2} />
                  {folder.files.length} {folder.files.length === 1 ? "file" : "files"}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <CreateItemModal
        open={folderModalOpen}
        title={renameTarget ? "Rename Folder" : "Create New Folder"}
        placeholder="e.g. Unit 3"
        initialValue={renameTarget?.name || ""}
        submitLabel={renameTarget ? "Save" : "Create"}
        onClose={() => setFolderModalOpen(false)}
        onCreate={handleFolderSubmit}
      />

      <UploadFilesModal
        open={uploadModalOpen}
        subject={subject?.name}
        folderOptions={folders.map((f) => f.name)}
        onClose={() => setUploadModalOpen(false)}
        onUploaded={({ folderName, file }) => addFile(subjectId, folderName, file.name)}
      />
    </div>
  );
}
