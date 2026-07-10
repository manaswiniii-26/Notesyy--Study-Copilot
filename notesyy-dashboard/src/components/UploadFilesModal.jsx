import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, UploadCloud } from "lucide-react";
import { uploadFile } from "../api/api";

export default function UploadFilesModal({
  open,
  subject,
  folderOptions = [],
  fixedFolder = null,
  onClose,
  onUploaded,
}) {
  const [folderName, setFolderName] = useState(fixedFolder || "");
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | uploading | success | error

  useEffect(() => {
    if (open) setFolderName(fixedFolder || "");
  }, [open, fixedFolder]);

  const handleClose = () => {
    setFile(null);
    setStatus("idle");
    onClose();
  };

  const handleUpload = async () => {
    if (!file || !folderName.trim()) return;
    setStatus("uploading");
    try {
      await uploadFile({ subject, unit: folderName.trim(), file });
      setStatus("success");
      onUploaded?.({ folderName: folderName.trim(), file });
      setTimeout(handleClose, 900);
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-ink-900/30 backdrop-blur-sm px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-glow"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display font-semibold text-ink-900 text-lg">Upload Files</h3>
              <button
                onClick={handleClose}
                className="text-ink-400 hover:text-ink-700 transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {fixedFolder ? (
              <p className="text-xs text-ink-400 mb-4">
                Uploading to <span className="font-medium text-ink-700">{fixedFolder}</span>
              </p>
            ) : (
              <>
                <label className="block text-xs font-medium text-ink-500 mb-1.5">Folder</label>
                <input
                  list="upload-folder-options"
                  value={folderName}
                  onChange={(e) => setFolderName(e.target.value)}
                  placeholder="e.g. Unit 3 — type any name"
                  className="w-full rounded-2xl border border-ink-100 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-300 outline-none focus:border-lavender-400 transition-colors mb-4"
                />
                <datalist id="upload-folder-options">
                  {folderOptions.map((name) => (
                    <option key={name} value={name} />
                  ))}
                </datalist>
              </>
            )}

            <label className="block text-xs font-medium text-ink-500 mb-1.5">File</label>
            <label className="flex items-center gap-2 w-full rounded-2xl border border-dashed border-ink-200 px-4 py-4 text-sm text-ink-400 cursor-pointer hover:border-lavender-300 hover:text-lavender-600 transition-colors mb-5">
              <UploadCloud size={16} strokeWidth={2} />
              <span className="truncate">{file ? file.name : "Choose a file"}</span>
              <input
                type="file"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </label>

            {status === "error" && (
              <p className="text-xs text-red-500 mb-3">Upload failed. Please try again.</p>
            )}

            <button
              onClick={handleUpload}
              disabled={!file || !folderName.trim() || status === "uploading"}
              className="w-full py-2.5 rounded-2xl bg-lavender-600 text-white text-sm font-medium hover:bg-lavender-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "uploading" ? "Uploading..." : status === "success" ? "Uploaded" : "Upload"}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
