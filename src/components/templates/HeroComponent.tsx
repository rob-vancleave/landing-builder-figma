import { EditableText } from '../builder/EditableText';

interface HeroComponentProps {
  id: string;
  data: {
    title: string;
    subtitle: string;
    ctaText: string;
  };
  onUpdate: (id: string, data: any) => void;
}

export function HeroComponent({ id, data, onUpdate }: HeroComponentProps) {
  const updateField = (field: string, value: string) => {
    onUpdate(id, { ...data, [field]: value });
  };

  return (
    <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20 px-8 rounded-lg">
      <div className="max-w-4xl mx-auto text-center">
        <EditableText
          as="h1"
          initialText={data.title}
          onChange={(text) => updateField('title', text)}
          className="mb-6"
        />
        <EditableText
          as="p"
          initialText={data.subtitle}
          onChange={(text) => updateField('subtitle', text)}
          className="mb-8 opacity-90"
        />
        <button className="bg-primary-foreground text-primary px-8 py-3 rounded-lg hover:opacity-90 transition-opacity">
          <EditableText
            as="span"
            initialText={data.ctaText}
            onChange={(text) => updateField('ctaText', text)}
          />
        </button>
      </div>
    </div>
  );
}
