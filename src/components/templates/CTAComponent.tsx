import { EditableText } from '../builder/EditableText';

interface CTAComponentProps {
  id: string;
  data: {
    title: string;
    description: string;
    buttonText: string;
  };
  onUpdate: (id: string, data: any) => void;
}

export function CTAComponent({ id, data, onUpdate }: CTAComponentProps) {
  const updateField = (field: string, value: string) => {
    onUpdate(id, { ...data, [field]: value });
  };

  return (
    <div className="bg-accent py-16 px-8 rounded-lg">
      <div className="max-w-2xl mx-auto text-center">
        <EditableText
          as="h2"
          initialText={data.title}
          onChange={(text) => updateField('title', text)}
          className="mb-4"
        />
        <EditableText
          as="p"
          initialText={data.description}
          onChange={(text) => updateField('description', text)}
          className="mb-6 text-muted-foreground"
        />
        <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition-opacity">
          <EditableText
            as="span"
            initialText={data.buttonText}
            onChange={(text) => updateField('buttonText', text)}
          />
        </button>
      </div>
    </div>
  );
}
