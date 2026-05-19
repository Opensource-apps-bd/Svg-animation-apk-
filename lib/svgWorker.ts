// SVG Animation Web Worker
// Processes large SVGs without blocking the main thread

self.onmessage = (event: MessageEvent) => {
  const { svgContent, effect, duration } = event.data;

  try {
    const animatedSvg = processAnimation(svgContent, effect, duration);
    self.postMessage({ success: true, result: animatedSvg });
  } catch (error) {
    self.postMessage({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

function processAnimation(
  svgContent: string,
  effect: 'draw' | 'assemble' | 'none',
  duration: number
): string {
  if (effect === 'none') return svgContent;

  let animatedSvg = svgContent;

  if (effect === 'draw') {
    animatedSvg = addDrawAnimation(svgContent, duration);
  } else if (effect === 'assemble') {
    animatedSvg = addAssembleAnimation(svgContent, duration);
  }

  return animatedSvg;
}

function addDrawAnimation(svgContent: string, duration: number): string {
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

  return svgContent.replace('</svg>', `${animationStyle}</svg>`);
}

function addAssembleAnimation(svgContent: string, duration: number): string {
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

  return svgContent.replace('</svg>', `${animationStyle}</svg>`);
}
