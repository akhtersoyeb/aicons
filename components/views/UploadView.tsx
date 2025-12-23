import { useState, useRef } from "react";
import { Upload, FileImage, X } from "lucide-react";

interface UploadViewProps {
  onNext: (fileUrl: string) => void;
}

export default function UploadView({ onNext }: UploadViewProps) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    setFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleSubmit = () => {
    if (preview) {
      onNext(preview);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Upload Your Logo
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Upload your brand logo to get started with festive animations.
        </p>
      </div>

      <div className="w-full">
        {!preview ? (
          <div
            className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
              dragActive
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                : "border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
          >
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              onChange={handleChange}
              accept="image/*"
            />
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
              <Upload className="w-10 h-10 mb-3 text-zinc-400" />
              <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">
                <span className="font-semibold">Click to upload</span> or drag
                and drop
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                SVG, PNG, JPG or GIF (MAX. 2MB)
              </p>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-64 bg-zinc-100 dark:bg-zinc-900 rounded-lg flex items-center justify-center border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <img
              src={preview}
              alt="Logo preview"
              className="max-h-56 max-w-full object-contain p-4"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                clearFile();
              }}
              className="absolute top-2 right-2 p-1 bg-white dark:bg-zinc-800 rounded-full shadow-sm border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700"
            >
              <X className="w-4 h-4 text-zinc-500" />
            </button>
          </div>
        )}
      </div>

      <button
        onClick={handleSubmit}
        disabled={!preview}
        className={`w-full py-4 px-8 rounded-full font-semibold text-white transition-all ${
          preview
            ? "bg-black dark:bg-white dark:text-black hover:opacity-90 shadow-lg"
            : "bg-zinc-300 dark:bg-zinc-800 cursor-not-allowed"
        }`}
      >
        Continue
      </button>
    </div>
  );
}
