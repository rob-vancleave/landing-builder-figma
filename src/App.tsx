import { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Download } from 'lucide-react';
import { ComponentLibrary } from './components/builder/ComponentLibrary';
import { Canvas } from './components/builder/Canvas';
import { Button } from './components/ui/button';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface CanvasComponent {
  id: string;
  type: string;
  data: any;
}

export default function App() {
  const [components, setComponents] = useState<CanvasComponent[]>([]);

  const handleAddComponent = (type: string, data: any) => {
    const newComponent: CanvasComponent = {
      id: `${type}-${Date.now()}-${Math.random()}`,
      type,
      data,
    };
    setComponents([...components, newComponent]);
  };

  const handleUpdateComponent = (id: string, data: any) => {
    setComponents(components.map((c) => (c.id === id ? { ...c, data } : c)));
  };

  const handleDeleteComponent = (id: string) => {
    setComponents(components.filter((c) => c.id !== id));
  };

  const handleMoveComponent = (fromIndex: number, toIndex: number) => {
    const newComponents = [...components];
    const [movedComponent] = newComponents.splice(fromIndex, 1);
    newComponents.splice(toIndex, 0, movedComponent);
    setComponents(newComponents);
  };

  const handleExportPDF = async () => {
    const canvas = document.getElementById('landing-page-canvas');
    if (!canvas) return;

    try {
      // Helper function to convert oklch to hex
      const convertOklchToHex = (oklchStr: string): string => {
        // Try to get the computed color from a temporary element
        const temp = document.createElement('div');
        temp.style.color = oklchStr;
        document.body.appendChild(temp);
        const computed = window.getComputedStyle(temp).color;
        document.body.removeChild(temp);
        
        // Convert rgb/rgba to hex
        const match = computed.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (match) {
          const r = parseInt(match[1]).toString(16).padStart(2, '0');
          const g = parseInt(match[2]).toString(16).padStart(2, '0');
          const b = parseInt(match[3]).toString(16).padStart(2, '0');
          return `#${r}${g}${b}`;
        }
        return '#000000';
      };

      // Clone the canvas element
      const clonedCanvas = canvas.cloneNode(true) as HTMLElement;
      clonedCanvas.style.position = 'absolute';
      clonedCanvas.style.left = '-9999px';
      document.body.appendChild(clonedCanvas);

      // Get all elements in the clone
      const allElements = clonedCanvas.querySelectorAll('*');
      
      // Apply computed styles to avoid oklch issues
      allElements.forEach((element) => {
        const htmlElement = element as HTMLElement;
        const computed = window.getComputedStyle(element);
        
        // Apply critical styles inline
        htmlElement.style.color = computed.color;
        htmlElement.style.backgroundColor = computed.backgroundColor;
        htmlElement.style.borderColor = computed.borderColor;
      });

      // Also apply to the clone itself
      const computedCanvas = window.getComputedStyle(canvas);
      clonedCanvas.style.backgroundColor = computedCanvas.backgroundColor;

      // Capture the cloned canvas as an image
      const canvasImage = await html2canvas(clonedCanvas, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      // Remove the clone
      document.body.removeChild(clonedCanvas);

      // Calculate PDF dimensions
      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvasImage.height * imgWidth) / canvasImage.width;

      // Create PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      // Add image to PDF (split into multiple pages if needed)
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(canvasImage.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297; // A4 height in mm

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(canvasImage.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= 297;
      }

      // Download PDF
      pdf.save('landing-page.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="size-full flex flex-col">
        {/* Header */}
        <div className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
          <div>
            <h1 className="text-lg">Landing Page Builder</h1>
            <p className="text-sm text-muted-foreground">Create beautiful landing pages</p>
          </div>
          <Button onClick={handleExportPDF} disabled={components.length === 0}>
            <Download className="w-4 h-4 mr-2" />
            Export to PDF
          </Button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          <ComponentLibrary />
          <Canvas
            components={components}
            onAddComponent={handleAddComponent}
            onUpdateComponent={handleUpdateComponent}
            onDeleteComponent={handleDeleteComponent}
            onMoveComponent={handleMoveComponent}
          />
        </div>
      </div>
    </DndProvider>
  );
}
