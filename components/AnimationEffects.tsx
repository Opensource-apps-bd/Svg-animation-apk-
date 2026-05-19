'use client';

interface AnimationEffectsProps {
  selectedEffect: 'draw' | 'assemble' | 'none';
  onEffectChange: (effect: 'draw' | 'assemble' | 'none') => void;
  duration: number;
  onDurationChange: (duration: number) => void;
  onPlay: () => void;
  isAnimating: boolean;
}

export default function AnimationEffects({
  selectedEffect,
  onEffectChange,
  duration,
  onDurationChange,
  onPlay,
  isAnimating,
}: AnimationEffectsProps) {
  const effects: Array<{ id: 'draw' | 'assemble' | 'none'; label: string; description: string }> = [
    { id: 'draw', label: 'Draw/Trace', description: 'Paths animate as if being drawn' },
    { id: 'assemble', label: 'Assemble', description: 'Elements fly from center' },
    { id: 'none', label: 'None', description: 'No animation' },
  ];

  return (
    <div className="space-y-6 bg-border/10 rounded-xl p-6 border border-border">
      {/* Effect Selection */}
      <div>
        <label className="block text-sm font-semibold mb-3 text-foreground">
          Animation Effect
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {effects.map((effect) => (
            <button
              key={effect.id}
              onClick={() => onEffectChange(effect.id)}
              className={`p-3 rounded-lg border transition-all text-left ${
                selectedEffect === effect.id
                  ? 'border-accent bg-accent/10'
                  : 'border-border hover:border-accent/50'
              }`}
            >
              <div className="font-medium text-sm">{effect.label}</div>
              <div className="text-xs text-foreground/60 mt-1">{effect.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Duration Control */}
      <div>
        <label className="block text-sm font-semibold mb-3 text-foreground">
          Animation Duration
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="0.5"
            max="5"
            step="0.1"
            value={duration}
            onChange={(e) => onDurationChange(parseFloat(e.target.value))}
            disabled={isAnimating}
            className="flex-1 h-2 rounded-lg appearance-none bg-border cursor-pointer accent-accent"
          />
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-accent w-12 text-right">
              {duration.toFixed(1)}s
            </span>
          </div>
        </div>
      </div>

      {/* Play Button */}
      <button
        onClick={onPlay}
        disabled={isAnimating}
        className="w-full px-6 py-3 bg-accent hover:bg-accent-light disabled:bg-accent/50 text-foreground font-medium rounded-lg transition-all disabled:cursor-not-allowed"
      >
        {isAnimating ? 'Animation Playing...' : 'Play Animation'}
      </button>
    </div>
  );
}
