import { useDrop, useDrag } from 'react-dnd';
import { Trash2, GripVertical } from 'lucide-react';
import { HeroComponent } from '../templates/HeroComponent';
import { TextBlockComponent } from '../templates/TextBlockComponent';
import { CTAComponent } from '../templates/CTAComponent';
import { FeatureGridComponent } from '../templates/FeatureGridComponent';
import { ImageTextComponent } from '../templates/ImageTextComponent';
import { Button } from '../ui/button';

interface CanvasComponent {
  id: string;
  type: string;
  data: any;
}

interface CanvasProps {
  components: CanvasComponent[];
  onAddComponent: (type: string, data: any) => void;
  onUpdateComponent: (id: string, data: any) => void;
  onDeleteComponent: (id: string) => void;
  onMoveComponent: (fromIndex: number, toIndex: number) => void;
}

const componentMap = {
  hero: HeroComponent,
  textBlock: TextBlockComponent,
  cta: CTAComponent,
  featureGrid: FeatureGridComponent,
  imageText: ImageTextComponent,
};

interface DroppableComponentProps {
  component: CanvasComponent;
  index: number;
  onUpdate: (id: string, data: any) => void;
  onDelete: (id: string) => void;
  onMove: (fromIndex: number, toIndex: number) => void;
}

function DroppableComponent({ component, index, onUpdate, onDelete, onMove }: DroppableComponentProps) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'canvas-component',
    canDrop: (item: any) => {
      // Only accept canvas-component type for reordering
      return item.index !== undefined && item.index !== index;
    },
    drop: (item: { index: number }, monitor) => {
      // Only handle canvas-component drops (reordering)
      const didDrop = monitor.didDrop();
      if (!didDrop && item.index !== index) {
        onMove(item.index, index);
        return { moved: true };
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver({ shallow: true }) && monitor.canDrop(),
    }),
  }));

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'canvas-component',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const Component = componentMap[component.type as keyof typeof componentMap];
  if (!Component) return null;

  return (
    <div
      className={`relative group ${isDragging ? 'opacity-50' : ''} ${
        isOver ? 'ring-2 ring-primary' : ''
      }`}
    >
      <div className="absolute -left-10 top-4 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-2 z-10">
        <div
          ref={drag}
          className="p-2 bg-card border border-border rounded cursor-move hover:bg-accent"
        >
          <GripVertical className="w-4 h-4" />
        </div>
        <button
          onClick={() => onDelete(component.id)}
          className="p-2 bg-card border border-border rounded hover:bg-destructive hover:text-destructive-foreground transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      {/* Separate reorder drop zone */}
      <div ref={drop} className="absolute inset-0 pointer-events-none" />
      <Component id={component.id} data={component.data} onUpdate={onUpdate} />
    </div>
  );
}

export function Canvas({ components, onAddComponent, onUpdateComponent, onDeleteComponent, onMoveComponent }: CanvasProps) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'component',
    drop: (item: any, monitor) => {
      // Add new components from the library
      if (item.type && item.defaultData) {
        onAddComponent(item.type, item.defaultData);
        return { added: true };
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div className="flex-1 h-full overflow-auto bg-muted/30">
      <div
        className={`min-h-full p-12 transition-colors ${
          isOver ? 'bg-primary/5' : ''
        }`}
      >
        <div 
          ref={drop}
          className="max-w-5xl mx-auto bg-background rounded-lg shadow-lg overflow-hidden" 
          id="landing-page-canvas"
        >
          {components.length === 0 ? (
            <div className="py-32 text-center text-muted-foreground">
              <p>Drag components from the library to start building your landing page</p>
            </div>
          ) : (
            <div className="space-y-0">
              {components.map((component, index) => (
                <DroppableComponent
                  key={component.id}
                  component={component}
                  index={index}
                  onUpdate={onUpdateComponent}
                  onDelete={onDeleteComponent}
                  onMove={onMoveComponent}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
