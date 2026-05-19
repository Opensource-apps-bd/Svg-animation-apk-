'use client';

interface ModeSelectorProps {
  mode: 'preview' | 'export';
  onModeChange: (mode: 'preview' | 'export') => void;
}

export default function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
  return (
    <div className="flex gap-4 bg-border/30 rounded-lg p-1.5 w-fit mx-auto">
      <button
        onClick={() => onModeChange('preview')}
        className={`px-6 py-2 rounded-md font-medium transition-all ${
          mode === 'preview'
            ? 'bg-accent text-foreground'
            : 'text-foreground/60 hover:text-foreground'
        }`}
      >
        Preview Mode
      </button>
      <button
        onClick={() => onModeChange('export')}
        className={`px-6 py-2 rounded-md font-medium transition-all ${
          mode === 'export'
            ? 'bg-accent text-foreground'
            : 'text-foreground/60 hover:text-foreground'
        }`}
      >
        Direct Export
      </button>
    </div>
  );
}
