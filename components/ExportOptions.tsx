'use client';

import { useState } from 'react';

interface ExportOptionsProps {
  svgContent: string;
  fileName: string;
  effect: 'draw' | 'assemble' | 'none';
  duration: number;
}

export default function ExportOptions({
  svgContent,
  fileName,
  effect,
  duration,
}: ExportOptionsProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'processing' | 'success' | 'error'>(
    'idle'
  );

  const addAnimationToSVG = (svg: string): string => {
    let animatedSvg = svg;

    if (effect === 'draw') {
      // Add draw animation styles
      const animationStyle = `<style>
        @keyframes draw {
          from {
            stroke-dashoffset: 10000;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        svg path, svg line, svg polyline, svg polygon, svg circle, svg rect {
          stroke-dasharray: 10000;
          animation: draw ${duration}s ease-in-out forwards;
        }
      </style>`;
      animatedSvg = animatedSvg.replace('</svg>', `${animationStyle}</svg>`);
    } else if (effect === 'assemble') {
      // Add assemble animation styles
      const animationStyle = `<style>
        @keyframes assemble {
          from {
            opacity: 0;
            transform: translate(-50px, -50px) scale(0.3);
          }
          to {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
        }
        svg * {
          animation: assemble ${duration}s ease-out forwards;
          transform-origin: center;
        }
      </style>`;
      animatedSvg = animatedSvg.replace('</svg>', `${animationStyle}</svg>`);
    }

    return animatedSvg;
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportStatus('processing');

    try {
      // Add animation to SVG
      const animatedSvg = addAnimationToSVG(svgContent);

      // Create blob and download
      const blob = new Blob([animatedSvg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${fileName.replace('.svg', '')}_animated.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setExportStatus('success');
      setTimeout(() => setExportStatus('idle'), 3000);
    } catch (error) {
      console.error('[v0] Export error:', error);
      setExportStatus('error');
      setTimeout(() => setExportStatus('idle'), 3000);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6 bg-border/10 rounded-xl p-8 border border-border text-center">
      <div className="space-y-3">
        <h3 className="text-2xl font-semibold text-foreground">Export Animated SVG</h3>
        <p className="text-foreground/60">
          Your SVG will be processed and downloaded with embedded {effect === 'draw' ? 'draw' : 'assemble'} animations.
        </p>
      </div>

      <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
        <div className="text-sm text-foreground/70 space-y-1">
          <p>
            <span className="font-medium">Effect:</span> {effect === 'draw' ? 'Draw/Trace' : 'Assemble'}
          </p>
          <p>
            <span className="font-medium">Duration:</span> {duration}s
          </p>
          <p>
            <span className="font-medium">File:</span> {fileName}
          </p>
        </div>
      </div>

      <button
        onClick={handleExport}
        disabled={isExporting}
        className={`w-full px-6 py-4 font-medium rounded-lg transition-all ${
          exportStatus === 'success'
            ? 'bg-green-600/20 text-green-400 border border-green-600/30'
            : exportStatus === 'error'
              ? 'bg-red-600/20 text-red-400 border border-red-600/30'
              : 'bg-accent hover:bg-accent-light text-foreground'
        } ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {isExporting
          ? 'Processing & Downloading...'
          : exportStatus === 'success'
            ? 'Downloaded Successfully!'
            : exportStatus === 'error'
              ? 'Export Failed'
              : 'Export & Download'}
      </button>

      <p className="text-xs text-foreground/40">
        The animated SVG will open in your default application
      </p>
    </div>
  );
}
