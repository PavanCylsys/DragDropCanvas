# DragDrop - Canvas Image Editor

A modern React application for drag-and-drop image management with real-time canvas editing capabilities. Built with React, Vite, and Tailwind CSS.

## Features

### Core Functionality
- **Drag & Drop**: Drag images from the left panel and drop them onto the canvas
- **Image Manipulation**:
  - **Move**: Click and drag images to reposition them on the canvas
  - **Resize**: Use the resize handle (bottom-right corner) to adjust image dimensions
  - **Remove**: Remove images from canvas and return them to the left panel
- **Real-time Properties Display**: View image coordinates (X, Y) and dimensions (Width, Height) in the right panel
- **Console Logging**: All interactions are logged to the browser console with detailed information

### User Interface
- **Three-Panel Layout**:
  - **Left Panel**: Media items library with draggable images
  - **Center Canvas**: Drop zone for arranging and editing images
  - **Right Panel**: Real-time properties display for selected images
- **Dark Theme**: Modern dark UI with Tailwind CSS styling
- **Responsive Design**: Clean and intuitive interface

## Installation

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Usage

### Adding Images to Canvas
1. Drag an image from the **Left Panel** (Media Items)
2. Drop it anywhere on the **Canvas** area
3. The image will appear at the drop location and be automatically selected

### Moving Images
1. Click on an image on the canvas to select it
2. Click and drag the image to move it to a new position
3. The right panel will update in real-time showing the new coordinates

### Resizing Images
1. Select an image on the canvas
2. Click and drag the **blue resize handle** in the bottom-right corner
3. The right panel will update in real-time showing the new dimensions

### Removing Images
1. Select an image on the canvas
2. Click the **"Remove from Canvas"** button in the right panel
3. Confirm the removal
4. The image will be removed from the canvas and returned to the left panel

### Viewing Properties
- Select any image on the canvas to view its properties in the right panel:
  - Image name
  - X and Y position (in pixels)
  - Width and height (in pixels)
  - Summary with combined position and size

## Project Structure

```
DragDrop/
├── src/
│   ├── components/
│   │   ├── Canvas.jsx          # Canvas container component
│   │   ├── CanvasItem.jsx       # Individual canvas item component
│   │   ├── DragDropContainer.jsx # Main container component
│   │   ├── LeftPanel.jsx        # Left panel with media items
│   │   ├── MediaItem.jsx        # Individual media item component
│   │   └── RightPanel.jsx       # Right panel with properties
│   ├── hooks/
│   │   └── useCanvas.js         # Custom hook with all canvas logic
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Application entry point
│   └── index.css               # Global styles with Tailwind
├── public/                     # Static assets
├── package.json                # Project dependencies
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
└── vite.config.js              # Vite configuration
```

## Technologies Used

- **React 19.2.0** - UI library
- **Vite 7.2.4** - Build tool and dev server
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Console Logging

The application logs all interactions to the browser console:

- **DROP**: When an image is dropped on the canvas
- **MOVE**: When an image is moved (throttled to every 100ms)
- **RESIZE**: When an image is resized (throttled to every 100ms)
- **REMOVE**: When an image is removed from the canvas

Each log includes:
- Image name/ID
- X and Y position
- Width and height dimensions

## Development

### Code Organization
- **Components**: Reusable UI components in `src/components/`
- **Hooks**: Custom React hooks in `src/hooks/`
- **Logic Separation**: All business logic is in the `useCanvas` hook
- **Styling**: Tailwind CSS classes used throughout components

### Key Features Implementation
- **State Management**: React hooks (useState, useRef)
- **Event Handling**: Mouse events for drag, drop, resize, and move
- **Real-time Updates**: State updates trigger UI updates automatically
- **Boundary Constraints**: Images are constrained within canvas bounds

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to submit issues and enhancement requests!
