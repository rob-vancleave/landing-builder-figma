import { EditableText } from '../builder/EditableText';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ImageTextComponentProps {
  id: string;
  data: {
    title: string;
    content: string;
    imageUrl: string;
    imageAlt: string;
  };
  onUpdate: (id: string, data: any) => void;
}

export function ImageTextComponent({ id, data, onUpdate }: ImageTextComponentProps) {
  const updateField = (field: string, value: string) => {
    onUpdate(id, { ...data, [field]: value });
  };

  return (
    <div className="py-12 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <ImageWithFallback
            src={data.imageUrl}
            alt={data.imageAlt}
            className="w-full h-64 object-cover rounded-lg"
          />
        </div>
        <div>
          <EditableText
            as="h2"
            initialText={data.title}
            onChange={(text) => updateField('title', text)}
            className="mb-4"
          />
          <EditableText
            as="p"
            initialText={data.content}
            onChange={(text) => updateField('content', text)}
            className="text-muted-foreground"
          />
        </div>
      </div>
    </div>
  );
}
