"use client";

import React, { useCallback, useRef, useState } from 'react';
import { Upload } from 'lucide-react';

interface ResumeUploadBoxProps {
  onFileSelected: (file: File) => void;
  disabled?: boolean;
  maxSizeMB?: number;
}

export function ResumeUploadBox({ onFileSelected, disabled = false, maxSizeMB = 5 }: ResumeUploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (disabled) return;
    onFileSelected(file);
  }, [onFileSelected, disabled]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile, disabled]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleClick = () => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
    // Reset input
    e.target.value = '';
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={handleClick}
      className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors cursor-pointer
        ${isDragging ? 'border-blue-400 bg-blue-50' : 'border-zinc-300 bg-zinc-50 hover:border-zinc-400'}
        ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
        <Upload className="h-6 w-6 text-zinc-500" />
      </div>
      <p className="font-medium text-zinc-700">Drag & drop your resume here</p>
      <p className="mt-1 text-sm text-zinc-500">PDF or DOCX (max {maxSizeMB}MB)</p>

      <div className="my-4 text-xs text-zinc-400">or</div>

      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); handleClick(); }}
        disabled={disabled}
        className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-50"
      >
        Choose file
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={handleFileInputChange}
        className="hidden"
        disabled={disabled}
      />
    </div>
  );
}
