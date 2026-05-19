'use client';

import { useState, useEffect, useRef } from 'react';
import AnimationEffects from './AnimationEffects';
import ExportOptions from './ExportOptions';

interface AnimationPreviewProps {
  svgContent: string;
  mode: 'preview' | 'export';
  fileName: string;
}

export default function AnimationPreview({
  svgContent,
  mode,
  fileName,
}: AnimationPreviewProps) {
  const [selectedEffect, setSelectedEffect] = useState<'draw' | 'assemble' | 'none'>(
    'draw'
  );
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDuration, setAnimationDuration] = useState(2);
  const containerRef = useRef<HTMLDivElement>(null);
  const workerRef = useRef<Worker | null>(null);

  // Initialize Web Worker for large SVG processing
  useEffect(() => {
    // Web Workers are typically not available in development or Turbopack
    // Fall back to main thread processing
    console.log('[v0] Web Worker support depends on bundler configuration');
  }, [mode]);

  const playAnimation = () => {
    if (!containerRef.current) return;

    setIsAnimating(true);
    const svg = containerRef.current.querySelector('svg');
    if (!svg) return;

    // Apply animation based on selected effect
    if (selectedEffect === 'draw') {
      applyDrawAnimation(svg);
    } else if (selectedEffect === 'assemble') {
      applyAssembleAnimation(svg);
    }

    // Auto stop animation after duration
    setTimeout(() => {
      setIsAnimating(false);
      resetAnimation(svg);
    }, animationDuration * 1000);
  };

  const applyDrawAnimation = (svg: SVGElement) => {
    const paths = svg.querySelectorAll('path, line, polyline, polygon, circle, rect');
    paths.forEach((el, index) => {
      const element = el as SVGElement;
      const length = (element as any).getTotalLength?.() || 100;

      element.style.strokeDasharray = String(length);
      element.style.strokeDashoffset = String(length);
      element.style.animation = `draw ${animationDuration}s ease-in-out forwards`;
      element.style.animationDelay = `${index * 0.05}s`;
    });

    // Inject animation keyframes
    if (!document.getElementById('draw-animation')) {
      const style = document.createElement('style');
      style.id = 'draw-animation';
      style.textContent = `
        @keyframes draw {
          to {
            stroke-dashoffset: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
  };

  const applyAssembleAnimation = (svg: SVGElement) => {
    const elements = svg.querySelectorAll('*');
    const svgElement = svg as any;
    const centerX = svgElement.viewBox?.baseVal?.width / 2 || 100;
    const centerY = svgElement.viewBox?.baseVal?.height / 2 || 100;

    elements.forEach((el, index) => {
      if (el === svg) return;
      const element = el as SVGElement;
      const rect = element.getBoundingClientRect();
      const offsetX = (centerX - rect.width / 2) * Math.random() - centerX;
      const offsetY = (centerY - rect.height / 2) * Math.random() - centerY;

      element.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(0.5)`;
      element.style.opacity = '0';
      element.style.animation = `assemble ${animationDuration}s ease-out forwards`;
      element.style.animationDelay = `${index * 0.03}s`;
    });

    if (!document.getElementById('assemble-animation')) {
      const style = document.createElement('style');
      style.id = 'assemble-animation';
      style.textContent = `
        @keyframes assemble {
          to {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
        }
      `;
      document.head.appendChild(style);
    }
  };

  const resetAnimation = (svg: SVGElement) => {
    const elements = svg.querySelectorAll('*');
    elements.forEach((el) => {
      const element = el as SVGElement;
      element.style.animation = 'none';
      element.style.strokeDashoffset = '';
      element.style.transform = '';
      element.style.opacity = '';
    });
  };

  if (mode === 'export') {
    return (
      <ExportOptions
        svgContent={svgContent}
        fileName={fileName}
        effect={selectedEffect}
        duration={animationDuration}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Animation Controls */}
      <AnimationEffects
        selectedEffect={selectedEffect}
        onEffectChange={setSelectedEffect}
        duration={animationDuration}
        onDurationChange={setAnimationDuration}
        onPlay={playAnimation}
        isAnimating={isAnimating}
      />

      {/* Preview Container */}
      <div className="bg-border/20 rounded-xl p-8 min-h-96 flex items-center justify-center border border-border">
        <div
          ref={containerRef}
          className="w-full h-96 flex items-center justify-center"
          dangerouslySetInnerHTML={{ __html: svgContent }}
        />
      </div>

      <p className="text-center text-foreground/50 text-sm">
        Click Play to preview the animation effect
      </p>
    </div>
  );
}
