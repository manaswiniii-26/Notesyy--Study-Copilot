import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText, Upload } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import UploadFilesModal from "../../components/UploadFilesModal";
import CreateItemModal from "../../components/CreateItemModal";
import CardMenu from "../../components/CardMenu";
import { useLibrary, formatRelativeTime } from "../../context/LibraryContext";

export default function FolderFiles() {
  const { subjectId, folderId } = useParams();
  const { getSubject, getFolder, addFile, renameFile, deleteFile } = useLibrary();

  const subject = getSubject(subjectId);
  const folder = getFolder(subjectId, folderId);

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [renameTarget, setRenameTarget] = useState(null);
  const [renameModalOpen, setRenameModalOpen] = useState(false);

  const openRename = (file) => {
    setRenameTarget(file);
    setRenameModalOpen(true);
  };

  const handleRenameSubmit = (name) => {
    if (renameTarget) renameFile(subjectId, folderId, renameTarget.id, name);
    setRenameModalOpen(false);
  };

  const handleDelete = (file) => {
    if (window.confirm(`Delete "${file.name}"?`)) {
      deleteFile(subjectId, folderId, file.id);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFAFF]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 pb-16">
        <PageHeader title={folder?.name || "Folder"} subtitle={subject?.name} />

        <div className="flex items-center justify-end mb-5">
          <button
            onClick={() => setUploadModalOpen(true)}
            className="flex items-center gap-2 rounded-full bg-lavender-600 text-white text-sm font-medium px-5 py-2.5 hover:bg-lavender-700 transition-colors shadow-soft"
          >
            <Upload size={16} strokeWidth={2.5} />
            Upload Files
          </button>
        </div>

        {!folder || folder.files.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 rounded-3xl border border-dashed border-ink-200">
            <p className="text-ink-400 text-sm">No files yet in this folder.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {folder.files.map((file) => (
              <motion.div
                key={file.id}
                className="relative rounded-3xl bg-white border border-ink-100 p-6 shadow-soft"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <div className="absolute top-4 right-4">
                  <CardMenu onRename={() => openRename(file)} onDelete={() => handleDelete(file)} />
                </div>

                <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4 bg-lavender-50 text-lavender-600">
                  <FileText size={20} strokeWidth={2} />
                </div>
                <h3 className="font-display font-semibold text-ink-900 text-sm truncate pr-6">
                  {file.name}
                </h3>
                <p className="text-ink-400 text-xs mt-2">
                  Uploaded {formatRelativeTime(file.uploadedAt)}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <UploadFilesModal
        open={uploadModalOpen}
        subject={subject?.name}
        fixedFolder={folder?.name}
        onClose={() => setUploadModalOpen(false)}
        onUploaded={({ folderName, file }) => addFile(subjectId, folderName, file.name)}
      />

      <CreateItemModal
        open={renameModalOpen}
        title="Rename File"
        placeholder="File name"
        initialValue={renameTarget?.name || ""}
        submitLabel="Save"
        onClose={() => setRenameModalOpen(false)}
        onCreate={handleRenameSubmit}
      />
    </div>
  );
}
