# SVG Animation Studio

A modern, high-performance SVG animation tool built with Next.js that handles large SVG files (2MB+) without lag. Upload SVG files and apply smooth animation effects with Draw/Trace or Assemble animations.

## Features

- **Large File Support**: Handle SVG files up to 50MB without performance issues
- **Hybrid Processing**: 
  - Preview Mode: Client-side animation with real-time preview
  - Direct Export: Server-side processing for guaranteed speed with large files
- **Animation Effects**:
  - **Draw/Trace**: Paths animate as if being drawn with stroke-dash animations
  - **Assemble**: Elements fly from center and assemble smoothly
- **Customizable Duration**: Adjust animation speed from 0.5s to 5s
- **Export Format**: Download animated SVG with embedded animations
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Dark-themed, accessible interface built with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4 with custom design tokens
- **Language**: TypeScript
- **Deployment**: Vercel
- **Processing**: Server-side API with Node.js, Client-side with requestAnimationFrame

## Getting Started

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd svg-animation-studio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Building for Production

```bash
npm run build
npm start
```

## How It Works

### Upload Phase
1. Drag and drop an SVG file or click to select
2. File is validated (SVG format, max 50MB)
3. Content is parsed and loaded into memory

### Preview Mode
- See animations in real-time before exporting
- Adjustable animation duration (0.5s - 5s)
- Choose from multiple animation effects
- Client-side processing using CSS animations

### Direct Export Mode
- Skip preview and download immediately
- Optimized server-side processing
- Best for large 2MB+ files
- No client-side lag or performance issues

### Export
- Download SVG file with embedded animation styles
- Animations play automatically when file is opened
- Compatible with all modern browsers

## File Structure

```
├── app/
│   ├── api/
│   │   └── animate/
│   │       └── route.ts          # Server-side animation processing
│   ├── page.tsx                  # Main application page
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles & design tokens
├── components/
│   ├── AnimationEffects.tsx       # Animation controls and effect selection
│   ├── AnimationPreview.tsx       # Preview container with animation logic
│   ├── ExportOptions.tsx          # Export configuration
│   ├── ModeSelector.tsx           # Preview/Export mode toggle
│   └── SVGUploader.tsx            # File upload interface
├── lib/
│   ├── svgUtils.ts               # SVG parsing utilities
│   └── svgWorker.ts              # Web Worker for off-thread processing
└── tailwind.config.ts            # Tailwind configuration
```

## API Endpoints

### POST /api/animate

Process and return an animated SVG file.

**Request:**
```json
{
  "svgContent": "<svg>...</svg>",
  "effect": "draw" | "assemble" | "none",
  "duration": 2,
  "fileName": "image.svg"
}
```

**Response:**
- Content-Type: `image/svg+xml`
- Returns animated SVG as file download

## Performance

- Handles 2MB+ SVG files without main thread blocking
- Server-side processing for guaranteed performance
- Client-side animations use CSS transforms for 60fps
- Optimized for Vercel's serverless architecture

## Browser Support

- Chrome/Edge 88+
- Firefox 87+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Deployment

### Deploy to Vercel (Recommended)

The project is configured for Vercel deployment:

```bash
# Using Vercel CLI
vercel

# Or push to GitHub and connect in Vercel dashboard
git push origin main
```

Environment variables (if needed):
- None required for basic functionality

## Limitations

- Maximum file size: 50MB (configurable)
- Animation complexity depends on SVG structure
- No real-time collaboration features
- Export animations are CSS-based, may behave differently in different environments

## Future Enhancements

- Additional animation effects (fade, rotate, blur)
- Animation timeline editor
- Batch processing multiple SVGs
- Custom animation timing curves
- Animation preview before export
- SVG optimization during processing

## License

MIT

## Support

For issues or questions, please open an issue on GitHub or contact support.

---

Built with Next.js and deployed on Vercel for optimal performance and scalability.
