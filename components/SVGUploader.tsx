'use client';

import { useRef, useState } from 'react';

interface SVGUploaderProps {
  onUpload: (svgContent: string, fileName: string) => void;
}

export default function SVGUploader({ onUpload }: SVGUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFile = async (file: File) => {
    setError('');
    setIsLoading(true);

    // Validate file type
    if (!file.type.includes('svg') && !file.name.endsWith('.svg')) {
      setError('Please upload a valid SVG file');
      setIsLoading(false);
      return;
    }

    // Validate file size (limit to 50MB for safety)
    const maxSize = 50 * 1024 * 1024;
    if (file.size > maxSize) {
      setError('File size exceeds 50MB limit');
      setIsLoading(false);
      return;
    }

    try {
      const text = await file.text();
      onUpload(text, file.name);
    } catch (err) {
      setError('Failed to read file. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
          isDragging
            ? 'border-accent bg-accent/5'
            : 'border-border hover:border-accent/50 hover:bg-accent/5'
        } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".svg"
          onChange={handleFileInputChange}
          disabled={isLoading}
          className="hidden"
        />

        <div className="space-y-4">
          {/* Upload Icon */}
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-1">
              {isLoading ? 'Processing...' : 'Upload SVG File'}
            </h3>
            <p className="text-foreground/60">
              {isLoading
                ? 'Reading your SVG file...'
                : 'Drag and drop your SVG here, or click to select'}
            </p>
            <p className="text-foreground/40 text-sm mt-2">
              Supports files up to 50MB
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
