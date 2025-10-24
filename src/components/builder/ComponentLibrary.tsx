import { useDrag } from 'react-dnd';
import { LayoutTemplate, Type, MousePointerClick, Grid3x3, Image } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { Card } from '../ui/card';

const componentTypes = [
  {
    type: 'hero',
    label: 'Hero Section',
    icon: LayoutTemplate,
    defaultData: {
      title: 'Welcome to Your Brand',
      subtitle: 'Create amazing landing pages with our drag and drop builder',
      ctaText: 'Get Started',
    },
  },
  {
    type: 'textBlock',
    label: 'Text Block',
    icon: Type,
    defaultData: {
      title: 'About Our Product',
      content: 'This is a text block. Double-click any text to edit it and make it your own.',
    },
  },
  {
    type: 'cta',
    label: 'Call to Action',
    icon: MousePointerClick,
    defaultData: {
      title: 'Ready to Get Started?',
      description: 'Join thousands of satisfied customers today',
      buttonText: 'Sign Up Now',
    },
  },
  {
    type: 'featureGrid',
    label: 'Feature Grid',
    icon: Grid3x3,
    defaultData: {
      title: 'Why Choose Us',
      features: [
        { title: 'Fast Performance', description: 'Lightning-fast load times for your users' },
        { title: 'Secure & Reliable', description: 'Enterprise-grade security you can trust' },
        { title: 'Easy to Use', description: 'Intuitive interface that anyone can master' },
      ],
    },
  },
  {
    type: 'imageText',
    label: 'Image + Text',
    icon: Image,
    defaultData: {
      title: 'Beautiful Design Meets Functionality',
      content: 'Combine stunning visuals with compelling copy to tell your story.',
      imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop',
      imageAlt: 'Team collaboration',
    },
  },
];

interface DraggableItemProps {
  type: string;
  label: string;
  icon: any;
  defaultData: any;
}

function DraggableItem({ type, label, icon: Icon, defaultData }: DraggableItemProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'component',
    item: { type, defaultData },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`p-4 bg-card border border-border rounded-lg cursor-move hover:border-primary transition-colors ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <span className="text-sm">{label}</span>
      </div>
    </div>
  );
}

export function ComponentLibrary() {
  return (
    <div className="w-80 bg-card border-r border-border h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <h2 className="mb-1">Component Library</h2>
        <p className="text-sm text-muted-foreground">Drag components to the canvas</p>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-3">
          {componentTypes.map((component) => (
            <DraggableItem key={component.type} {...component} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
