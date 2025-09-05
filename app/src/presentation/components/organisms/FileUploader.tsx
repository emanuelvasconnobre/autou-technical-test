import React, { useState, useRef, ChangeEvent, DragEvent, FC } from "react";
import { Upload, Loader2 } from "lucide-react";

type Props = {
  onFileSelect: (file: File) => void;
  isUploading: boolean;
};

const FileUploader: FC<Props> = ({ onFileSelect, isUploading }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div
      className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
        dragActive
          ? "border-purple-400 bg-purple-500/10"
          : "border-gray-600 hover:border-purple-500"
      } ${isUploading ? "opacity-50 pointer-events-none" : ""}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".txt,.pdf"
        onChange={handleChange}
      />

      <div className="flex flex-col items-center space-y-4">
        {isUploading ? (
          <>
            <Loader2 className="w-12 h-12 text-purple-400 animate-spin" />
            <p className="text-gray-300">Processando arquivo...</p>
          </>
        ) : (
          <>
            <Upload className="w-12 h-12 text-gray-400" />
            <div>
              <p className="text-white font-medium mb-2">
                Arraste e solte seu arquivo aqui ou clique para escolher
              </p>
              <p className="text-gray-400 text-sm">Suportamos arquivos TXT e PDF</p>
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 transition-colors"
            >
              Selecionar arquivo
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default FileUploader;
