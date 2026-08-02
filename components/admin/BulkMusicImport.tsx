"use client";

import { useState, useRef, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Music,
  FolderOpen,
  Play,
  ChevronDown,
  ChevronUp,
  Trash2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/admin/ui/Input";

// ─── Types ───────────────────────────────────────────────────────────────────

type FileStatus = "pending" | "uploading" | "done" | "error";

interface BulkTrack {
  id: string;
  file: File;
  title: string;
  artist: string;
  previewUrl: string;
  audioUrl: string;
  status: FileStatus;
  error?: string;
  expanded: boolean;
}

interface BulkMusicImportProps {
  onImportComplete: () => void;
  onCancel: () => void;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Parse "Artist - Title.ext" or just "Title.ext" from a filename.
 */
function parseFilename(filename: string): { title: string; artist: string } {
  const nameWithoutExt = filename.replace(/\.[^.]+$/, "");
  const dashIdx = nameWithoutExt.indexOf(" - ");
  if (dashIdx !== -1) {
    return {
      artist: nameWithoutExt.slice(0, dashIdx).trim(),
      title: nameWithoutExt.slice(dashIdx + 3).trim(),
    };
  }
  return { title: nameWithoutExt.trim(), artist: "" };
}

function uid(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function BulkMusicImport({ onImportComplete, onCancel }: BulkMusicImportProps) {
  const [tracks, setTracks] = useState<BulkTrack[]>([]);
  const [importing, setImporting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  // ── File selection ──────────────────────────────────────────────────────────

  const addFiles = useCallback((files: FileList | File[]) => {
    const audioFiles = Array.from(files).filter((f) =>
      f.type.startsWith("audio/") || /\.(mp3|wav|ogg|flac|aac|m4a)$/i.test(f.name)
    );

    const newTracks: BulkTrack[] = audioFiles.map((file) => ({
      id: uid(),
      file,
      ...parseFilename(file.name),
      previewUrl: URL.createObjectURL(file),
      audioUrl: "",
      status: "pending",
      expanded: false,
    }));

    setTracks((prev) => [...prev, ...newTracks]);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) addFiles(e.target.files);
    e.target.value = "";
  };

  // ── Drag & Drop ─────────────────────────────────────────────────────────────

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  // ── Track editing ───────────────────────────────────────────────────────────

  const updateTrack = (id: string, patch: Partial<BulkTrack>) => {
    setTracks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  const removeTrack = (id: string) => {
    setTracks((prev) => {
      const removed = prev.find((t) => t.id === id);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return prev.filter((t) => t.id !== id);
    });
  };

  const toggleExpand = (id: string) => {
    setTracks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, expanded: !t.expanded } : t))
    );
  };

  // ── Upload single file ──────────────────────────────────────────────────────

  const uploadOne = async (track: BulkTrack): Promise<string> => {
    const ext = track.file.name.split(".").pop() ?? "mp3";
    const fileName = `${uid()}.${ext}`;
    const filePath = `music/${fileName}`;

    const { error } = await supabase.storage
      .from("public")
      .upload(filePath, track.file);

    if (error) throw new Error(error.message);

    const { data } = supabase.storage.from("public").getPublicUrl(filePath);
    return data.publicUrl;
  };

  // ── Import all ──────────────────────────────────────────────────────────────

  const handleImportAll = async () => {
    const pending = tracks.filter((t) => t.status === "pending");
    if (pending.length === 0) return;

    setImporting(true);

    // Upload all files (paralel, max 3 at a time)
    const CONCURRENCY = 3;
    const chunks: BulkTrack[][] = [];
    for (let i = 0; i < pending.length; i += CONCURRENCY) {
      chunks.push(pending.slice(i, i + CONCURRENCY));
    }

    const results: { track: BulkTrack; audioUrl?: string; error?: string }[] = [];

    for (const chunk of chunks) {
      await Promise.all(
        chunk.map(async (track) => {
          updateTrack(track.id, { status: "uploading" });
          try {
            const url = await uploadOne(track);
            updateTrack(track.id, { status: "done", audioUrl: url });
            results.push({ track, audioUrl: url });
          } catch (err: any) {
            updateTrack(track.id, { status: "error", error: err.message });
            results.push({ track, error: err.message });
          }
        })
      );
    }

    // Batch insert successful uploads
    const toInsert = results
      .filter((r) => r.audioUrl)
      .map((r, idx) => ({
        title: r.track.title || r.track.file.name,
        artist: r.track.artist,
        audio_url: r.audioUrl!,
        cover_url: "",
        order_index: idx,
      }));

    if (toInsert.length > 0) {
      await supabase.from("music").insert(toInsert);
    }

    setImporting(false);

    const allDone = results.every((r) => r.audioUrl);
    if (allDone) {
      // Small delay so user can see 100% completion
      setTimeout(() => onImportComplete(), 800);
    }
  };

  // ── Computed stats ──────────────────────────────────────────────────────────

  const total = tracks.length;
  const doneCount = tracks.filter((t) => t.status === "done").length;
  const errorCount = tracks.filter((t) => t.status === "error").length;
  const pendingCount = tracks.filter((t) => t.status === "pending").length;
  const progressPct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const hasPending = pendingCount > 0;

  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      {!importing && (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={() => setIsDragging(false)}
          onClick={() => fileInputRef.current?.click()}
          className={`
            relative flex flex-col items-center justify-center w-full min-h-[180px] rounded-2xl
            border-2 border-dashed cursor-pointer transition-all duration-200
            ${
              isDragging
                ? "border-[#4f9dff] bg-[#4f9dff0d] scale-[1.01]"
                : "border-[#ffffff18] bg-[#ffffff03] hover:bg-[#ffffff06] hover:border-[#4f9dff60]"
            }
          `}
        >
          <div className="flex flex-col items-center gap-3 text-[#8888a8] pointer-events-none">
            <div
              className={`p-4 rounded-full transition-colors ${
                isDragging ? "bg-[#4f9dff20] text-[#4f9dff]" : "bg-[#ffffff08]"
              }`}
            >
              <FolderOpen size={32} />
            </div>
            <div className="text-center">
              <p className="font-semibold text-white/80">
                {isDragging ? "Lepaskan file di sini" : "Pilih atau drop file audio"}
              </p>
              <p className="text-xs mt-1 text-[#555570]">
                Pilih banyak file sekaligus · MP3, WAV, OGG, FLAC, M4A
              </p>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="audio/*,.mp3,.wav,.ogg,.flac,.m4a,.aac"
            className="hidden"
            onChange={handleFileInput}
          />
        </div>
      )}

      {/* Track List */}
      {tracks.length > 0 && (
        <div className="space-y-3">
          {/* Header + Progress */}
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-semibold text-white/70">
              {total} lagu dipilih
              {doneCount > 0 && (
                <span className="ml-2 text-green-400">· {doneCount} selesai</span>
              )}
              {errorCount > 0 && (
                <span className="ml-2 text-red-400">· {errorCount} error</span>
              )}
            </span>
            {!importing && hasPending && (
              <button
                type="button"
                onClick={() => setTracks([])}
                className="text-xs text-[#555570] hover:text-red-400 transition-colors flex items-center gap-1"
              >
                <Trash2 size={12} /> Hapus semua
              </button>
            )}
          </div>

          {/* Progress bar (shown during import) */}
          {importing && (
            <div className="mb-4">
              <div className="flex justify-between text-xs text-[#8888a8] mb-1">
                <span>Mengupload...</span>
                <span>{progressPct}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#ffffff10] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#4f9dff] to-[#a78bfa] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>
          )}

          {/* Track rows */}
          <div className="glass-card rounded-2xl overflow-hidden divide-y divide-[#ffffff08]" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <AnimatePresence initial={false}>
              {tracks.map((track) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0, overflow: "hidden" }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Row header */}
                  <div className="flex items-center gap-3 px-4 py-3 hover:bg-[#ffffff03] transition-colors">
                    {/* Status icon */}
                    <div className="flex-shrink-0 w-8 flex justify-center">
                      {track.status === "pending" && (
                        <div className="w-7 h-7 rounded-full bg-[#ffffff08] flex items-center justify-center text-[#8888a8]">
                          <Music size={14} />
                        </div>
                      )}
                      {track.status === "uploading" && (
                        <Loader2 size={18} className="animate-spin text-[#4f9dff]" />
                      )}
                      {track.status === "done" && (
                        <CheckCircle2 size={18} className="text-green-400" />
                      )}
                      {track.status === "error" && (
                        <AlertCircle size={18} className="text-red-400" />
                      )}
                    </div>

                    {/* Title/Artist (compact) */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white/90 truncate">
                        {track.title || <span className="text-[#555570]">Untitled</span>}
                      </p>
                      <p className="text-xs text-[#8888a8] truncate">
                        {track.artist || <span className="italic">no artist</span>}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {track.status === "error" && (
                        <span className="text-[10px] text-red-400 max-w-[100px] truncate mr-1">
                          {track.error}
                        </span>
                      )}

                      {/* Expand to edit */}
                      {track.status === "pending" && (
                        <button
                          type="button"
                          onClick={() => toggleExpand(track.id)}
                          className="p-1.5 rounded-lg text-[#8888a8] hover:text-white hover:bg-white/5 transition-colors"
                          title="Edit"
                        >
                          {track.expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      )}

                      {/* Preview audio */}
                      {track.previewUrl && (
                        <audio
                          src={track.previewUrl}
                          className="hidden"
                          id={`preview-${track.id}`}
                        />
                      )}
                      <button
                        type="button"
                        title="Preview"
                        onClick={() => {
                          const el = document.getElementById(`preview-${track.id}`) as HTMLAudioElement;
                          if (el) el.paused ? el.play() : el.pause();
                        }}
                        className="p-1.5 rounded-lg text-[#8888a8] hover:text-[#4f9dff] hover:bg-white/5 transition-colors"
                      >
                        <Play size={14} />
                      </button>

                      {/* Remove */}
                      {!importing && (
                        <button
                          type="button"
                          onClick={() => removeTrack(track.id)}
                          className="p-1.5 rounded-lg text-[#8888a8] hover:text-red-400 hover:bg-red-500/10 transition-colors"
                          title="Hapus"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Expanded edit form */}
                  <AnimatePresence>
                    {track.expanded && track.status === "pending" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-1 bg-[#ffffff03] grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-medium text-[#8888a8] uppercase tracking-wider mb-1.5">
                              Title
                            </label>
                            <Input
                              value={track.title}
                              onChange={(e) => updateTrack(track.id, { title: e.target.value })}
                              placeholder="Song Title"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-medium text-[#8888a8] uppercase tracking-wider mb-1.5">
                              Artist
                            </label>
                            <Input
                              value={track.artist}
                              onChange={(e) => updateTrack(track.id, { artist: e.target.value })}
                              placeholder="Artist Name"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Bottom Actions */}
      <div className="flex gap-3 pt-2">
        {!importing && tracks.length > 0 && (
          <>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[#ffffff15] text-[#8888a8] hover:text-white hover:border-[#ffffff30] transition-all flex items-center gap-2"
            >
              <Upload size={14} /> Tambah lagi
            </button>

            <button
              type="button"
              onClick={handleImportAll}
              disabled={!hasPending}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all
                ${
                  hasPending
                    ? "bg-gradient-to-r from-[#4f9dff] to-[#a78bfa] text-white hover:opacity-90 shadow-lg shadow-[#4f9dff20]"
                    : "bg-[#ffffff08] text-[#555570] cursor-not-allowed"
                }`}
            >
              {importing ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Mengimport...
                </>
              ) : (
                <>
                  <Upload size={16} /> Import {pendingCount > 0 ? `${pendingCount} lagu` : "semua"}
                </>
              )}
            </button>
          </>
        )}

        {!importing && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#8888a8] hover:text-white transition-colors"
          >
            {tracks.length === 0 ? "Batal" : "Selesai"}
          </button>
        )}
      </div>
    </div>
  );
}
