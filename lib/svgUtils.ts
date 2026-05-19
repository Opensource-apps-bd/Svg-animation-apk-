export function parseSVG(svgString: string): SVGElement {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, 'image/svg+xml');
  return doc.documentElement as unknown as SVGElement;
}

export function getPathLength(path: SVGPathElement): number {
  try {
    return path.getTotalLength();
  } catch {
    return 0;
  }
}

export function createDrawAnimation(
  svg: SVGElement,
  duration: number
): SVGElement {
  const clonedSvg = svg.cloneNode(true) as SVGElement;

  const paths = clonedSvg.querySelectorAll(
    'path, line, polyline, polygon, circle, rect'
  );

  let maxLength = 0;
  paths.forEach((path) => {
    const element = path as any;
    const length = element.getTotalLength?.() || 100;
    maxLength = Math.max(maxLength, length);

    element.style.strokeDasharray = length;
    element.style.strokeDashoffset = length;
  });

  // Add animation style
  const style = document.createElement('style');
  style.textContent = `
    @keyframes draw {
      to { stroke-dashoffset: 0; }
    }
    svg path, svg line, svg polyline, svg polygon, svg circle, svg rect {
      animation: draw ${duration}s ease-in-out forwards;
    }
  `;
  clonedSvg.appendChild(style);

  return clonedSvg;
}

export function createAssembleAnimation(
  svg: SVGElement,
  duration: number
): SVGElement {
  const clonedSvg = svg.cloneNode(true) as SVGElement;
  const elements = clonedSvg.querySelectorAll('*');

  let delay = 0;
  elements.forEach((el) => {
    if (el === clonedSvg) return;
    const element = el as SVGElement;
    element.style.animation = `assemble ${duration}s ease-out ${delay}s forwards`;
    delay += 0.03;
  });

  const style = document.createElement('style');
  style.textContent = `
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
  `;
  clonedSvg.appendChild(style);

  return clonedSvg;
}
