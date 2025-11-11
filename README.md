# PDF Merger

A modern, browser-based PDF merging application built with React, TypeScript, and Vite.

## Features

- **Drag & Drop Upload**: Upload multiple PDF files by dragging them into the upload area or clicking to select
- **Reorder PDFs**: Easily reorder your PDFs using drag-and-drop before merging
- **Live Thumbnails**: Preview the first page of each PDF with auto-generated thumbnails
- **Client-Side Processing**: All PDF processing happens in your browser - no server uploads required
- **Clean UI**: Modern, responsive interface built with Tailwind CSS

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **Tailwind CSS 4** - Styling
- **pdf-merger-js** - PDF merging functionality
- **pdf.js** - PDF rendering for thumbnails
- **dnd-kit** - Drag-and-drop functionality

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Usage

1. Upload PDF files by dragging them into the upload area or clicking to select
2. Reorder the PDFs by dragging them into your desired sequence
3. Click "Merge & Download" to combine all PDFs into a single file
4. The merged PDF will automatically download to your device

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build locally
- `pnpm lint` - Run ESLint
- `pnpm deploy` - Build and deploy to Cloudflare Pages

## Deployment

This app is configured to deploy to Cloudflare Pages using the Cloudflare Vite plugin.

```bash
pnpm deploy
```

## License

MIT

## Author

Built with ❤️ by [Shang En](https://github.com/12458)

## Links

- [Source Code](https://github.com/12458/pdf-merge)
