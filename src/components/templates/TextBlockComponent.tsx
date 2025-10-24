import { EditableText } from '../builder/EditableText';

interface TextBlockComponentProps {
  id: string;
  data: {
    title: string;
    content: string;
  };
  onUpdate: (id: string, data: any) => void;
}

export function TextBlockComponent({ id, data, onUpdate }: TextBlockComponentProps) {
  const updateField = (field: string, value: string) => {
    onUpdate(id, { ...data, [field]: value });
  };

  return (
    <div className="py-12 px-8">
      <div className="max-w-3xl mx-auto">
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
  );
}
