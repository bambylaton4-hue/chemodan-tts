import React, { useState } from "react";
import { Upload, X } from "lucide-react";
import { ProjectScript } from "../types/voiceover";
import { parseVoiceoverHtml } from "../utils/htmlScriptParser";

interface ImportScriptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (script: ProjectScript) => void;
  onResetDefault: () => void;
}

export const ImportScriptModal: React.FC<ImportScriptModalProps> = ({
  isOpen,
  onClose,
  onImport,
  onResetDefault,
}) => {
  const [rawText, setRawText] = useState("");
  const [title, setTitle] = useState("");
  const [directions, setDirections] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    if (file.name.toLowerCase().endsWith(".html") || text.includes("<article>")) {
      const parsed = parseVoiceoverHtml(text);
      if (!parsed) {
        setError("Could not find <article> take blocks in this HTML file.");
        return;
      }
      onImport(parsed);
      onClose();
      return;
    }

    setTitle(file.name.replace(/\.[^.]+$/, ""));
    setRawText(text);
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmed = rawText.trim();
    if (!trimmed) {
      setError("Paste a transcript or upload an AI Studio voiceover HTML file.");
      return;
    }

    if (trimmed.includes("<article>") && trimmed.includes("TRANSCRIPT")) {
      const parsed = parseVoiceoverHtml(trimmed);
      if (parsed) {
        onImport(parsed);
        onClose();
        return;
      }
    }

    // Split into clean ~2,000-char takes along paragraph boundaries if long
    const paragraphs = trimmed.split(/\n{2,}/);
    const chunks: string[] = [];
    let current = "";
    for (const para of paragraphs) {
      if (current && current.length + para.length + 2 > 2200) {
        chunks.push(current.trim());
        current = para;
      } else {
        current = current ? `${current}\n\n${para}` : para;
      }
    }
    if (current.trim()) {
      chunks.push(current.trim());
    }

    const script: ProjectScript = {
      title: title.trim() || "Custom Voiceover Script",
      subtitle: `${chunks.length} ${chunks.length === 1 ? "take" : "takes"} · Custom import`,
      language: "en-US",
      setupInstructions:
        "Audition Take 01, pick a voice, and keep the same voice and model across all takes.",
      editingNotes: "Export individual WAVs or merge all takes into a master file.",
      globalDirections:
        directions.trim() ||
        "Read naturally at a steady conversational pace with clear articulation and natural breaths.",
      takes: chunks.map((chunk, idx) => ({
        id: `custom-${String(idx + 1).padStart(2, "0")}`,
        number: idx + 1,
        label: `Take ${String(idx + 1).padStart(2, "0")}`,
        scene: `Part ${idx + 1}`,
        takeDirection: "",
        transcript: chunk,
      })),
    };

    onImport(script);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
    >
      <div className="w-full max-w-2xl bg-white border border-zinc-200 rounded-xl shadow-lg overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
          <h2
            id="import-modal-title"
            className="text-lg font-serif font-medium text-zinc-900"
          >
            Import Voiceover HTML or Custom Text
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleCreateCustom} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-zinc-800 mb-2">
              Upload Google AI Studio HTML sheet or .txt file
            </label>
            <label className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-zinc-300 rounded-lg bg-zinc-50 hover:bg-zinc-100 transition-colors cursor-pointer text-sm text-zinc-700">
              <Upload className="w-4 h-4 text-zinc-500" />
              <span>Choose .html or .txt file</span>
              <input
                type="file"
                accept=".html,.htm,.txt"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="custom-title"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Project Title
              </label>
              <input
                id="custom-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Chapter One Narration"
                className="w-full px-3 py-2 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              />
            </div>

            <div>
              <label
                htmlFor="custom-directions"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Voice Style / Directions
              </label>
              <input
                id="custom-directions"
                type="text"
                value={directions}
                onChange={(e) => setDirections(e.target.value)}
                placeholder="Calm, observant, 150 WPM"
                className="w-full px-3 py-2 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="custom-transcript"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Or paste raw transcript / HTML source
            </label>
            <textarea
              id="custom-transcript"
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              rows={7}
              placeholder="Paste text to split automatically into takes, or paste an AI Studio voiceover HTML file..."
              className="w-full px-3 py-2.5 text-sm bg-zinc-50 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
            />
          </div>

          {error && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-200">
            <button
              type="button"
              onClick={() => {
                onResetDefault();
                onClose();
              }}
              className="px-3.5 py-2 text-xs font-medium text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Restore Default Script
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#172d4a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Load Script
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
