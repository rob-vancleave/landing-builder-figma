# Landing Page Builder

A drag-and-drop landing page builder that allows users to create custom layouts using pre-built components. Built with React, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Drag & Drop Interface** - Intuitive component library with drag-and-drop functionality
- 📝 **Editable Text** - Click on any text to edit it inline
- 🧩 **Pre-built Components** - Hero sections, text blocks, CTAs, feature grids, and image+text combinations
- 🔄 **Reorderable** - Drag to reorder components on the canvas
- 📄 **PDF Export** - Export your complete landing page to a PDF file
- 🎯 **Component Templates** - 5 customizable component types

## Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS V4** - Styling
- **react-dnd** - Drag and drop functionality
- **jspdf & html2canvas** - PDF export
- **shadcn/ui** - UI component library

## Project Structure

```
├── App.tsx                    # Main application component
├── components/
│   ├── builder/              # Builder-specific components
│   │   ├── Canvas.tsx        # Main canvas workspace
│   │   ├── ComponentLibrary.tsx
│   │   └── EditableText.tsx
│   ├── templates/            # Pre-built component templates
│   │   ├── HeroComponent.tsx
│   │   ├── TextBlockComponent.tsx
│   │   ├── CTAComponent.tsx
│   │   ├── FeatureGridComponent.tsx
│   │   └── ImageTextComponent.tsx
│   └── ui/                   # shadcn/ui components
└── styles/
    └── globals.css           # Global styles and Tailwind config
```

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Open your browser and start building!

## Usage

1. **Add Components**: Drag components from the left sidebar onto the canvas
2. **Edit Text**: Click on any text element to edit it
3. **Reorder**: Hover over a component and drag the grip icon to reorder
4. **Delete**: Click the trash icon to remove a component
5. **Export**: Click "Export to PDF" to download your landing page

## License

MIT
