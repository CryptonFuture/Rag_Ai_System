import { useState, useRef } from "react";
import {
  X,
  Upload,
  FileText,
  Trash2,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

export default function DocumentsPanel({
  documents,
  loading,
  onUpload,
  onDelete,
  onClose,
}) {
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    await onUpload(file);
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  const formatSize = (bytes) => {
    if (!bytes) return "";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <aside className="w-80 flex-shrink-0 bg-slate-900 border-l border-slate-800 flex flex-col h-full">
      <div className="h-14 flex items-center justify-between px-4 border-b border-slate-800">
        <h3 className="font-medium text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-sky-400" />
          Documents
        </h3>
        <button
          onClick={onClose}
          className="p-1.5 text-slate-500 hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 border-b border-slate-800">
        <label
          className={`flex flex-col items-center justify-center gap-2 w-full py-6 rounded-xl border-2 border-dashed cursor-pointer transition ${
            uploading
              ? "border-sky-500/50 bg-sky-500/5"
              : "border-slate-700 hover:border-sky-500/50 hover:bg-slate-800/50"
          }`}
        >
          {uploading ? (
            <>
              <Loader2 className="w-6 h-6 text-sky-400 animate-spin" />
              <span className="text-sm text-sky-400">Uploading & indexing...</span>
            </>
          ) : (
            <>
              <Upload className="w-6 h-6 text-slate-400" />
              <span className="text-sm text-slate-400">
                Drop or click to upload
              </span>
              <span className="text-xs text-slate-600">PDF, TXT, MD, DOCX</span>
            </>
          )}
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.txt,.md,.docx,.doc"
            className="hidden"
            onChange={handleFile}
            disabled={uploading}
          />
        </label>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 text-sky-500 animate-spin" />
          </div>
        ) : documents.length === 0 ? (
          <p className="text-center text-slate-500 text-sm py-8">
            No documents uploaded yet
          </p>
        ) : (
          documents.map((doc) => (
            <div
              key={doc._id}
              className="group flex items-start gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition"
            >
              <div className="w-9 h-9 rounded-lg bg-slate-700 flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-sky-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate font-medium">
                  {doc.filename}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  {doc.status === "ready" && (
                    <span className="flex items-center gap-1 text-xs text-emerald-400">
                      <CheckCircle className="w-3 h-3" /> Ready
                    </span>
                  )}
                  {doc.status === "processing" && (
                    <span className="flex items-center gap-1 text-xs text-amber-400">
                      <Loader2 className="w-3 h-3 animate-spin" /> Processing
                    </span>
                  )}
                  {doc.status === "failed" && (
                    <span className="flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="w-3 h-3" /> Failed
                    </span>
                  )}
                  <span className="text-xs text-slate-500">
                    {formatSize(doc.size)}
                  </span>
                  {doc.chunks > 0 && (
                    <span className="text-xs text-slate-500">
                      {doc.chunks} chunks
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={() => {
                  if (confirm("Delete this document?")) onDelete(doc._id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-500 hover:text-red-400 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
