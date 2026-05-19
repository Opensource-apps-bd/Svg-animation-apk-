'use client';

import { useState } from 'react';
import SVGUploader from '@/components/SVGUploader';
import AnimationPreview from '@/components/AnimationPreview';
import ModeSelector from '@/components/ModeSelector';

export default function Home() {
  const [uploadedSVG, setUploadedSVG] = useState<string | null>(null);
  const [svgFileName, setSvgFileName] = useState<string>('');
  const [mode, setMode] = useState<'preview' | 'export'>('preview');

  const handleUpload = (svgContent: string, fileName: string) => {
    setUploadedSVG(svgContent);
    setSvgFileName(fileName);
  };

  const handleReset = () => {
    setUploadedSVG(null);
    setSvgFileName('');
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-balance">
            SVG Animation Studio
          </h1>
          <p className="text-lg text-foreground/70 text-pretty">
            Animate large SVG files with smooth, powerful effects. Upload up to 2MB+ files and preview instantly.
          </p>
        </div>

        {!uploadedSVG ? (
          <SVGUploader onUpload={handleUpload} />
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-semibold">{svgFileName}</h2>
                <p className="text-foreground/60 text-sm mt-1">SVG file loaded and ready to animate</p>
              </div>
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-lg border border-border hover:border-accent hover:text-accent transition-colors"
              >
                Upload New
              </button>
            </div>

            <ModeSelector mode={mode} onModeChange={setMode} />

            <AnimationPreview svgContent={uploadedSVG} mode={mode} fileName={svgFileName} />
          </div>
        )}
      </div>
    </main>
  );
}
