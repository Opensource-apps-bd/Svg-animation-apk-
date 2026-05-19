import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { svgContent, effect, duration, fileName } = await request.json();

    if (!svgContent) {
      return NextResponse.json(
        { error: 'SVG content is required' },
        { status: 400 }
      );
    }

    let animatedSvg = svgContent;

    if (effect === 'draw') {
      animatedSvg = addDrawAnimation(svgContent, duration);
    } else if (effect === 'assemble') {
      animatedSvg = addAssembleAnimation(svgContent, duration);
    }

    // Return as downloadable file
    return new NextResponse(animatedSvg, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml',
        'Content-Disposition': `attachment; filename="${fileName.replace('.svg', '')}_animated.svg"`,
      },
    });
  } catch (error) {
    console.error('[v0] Animation API error:', error);
    return NextResponse.json(
      { error: 'Failed to process animation' },
      { status: 500 }
    );
  }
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
