import { EditableText } from '../builder/EditableText';
import { Zap, Shield, Rocket } from 'lucide-react';

interface FeatureGridComponentProps {
  id: string;
  data: {
    title: string;
    features: Array<{
      title: string;
      description: string;
    }>;
  };
  onUpdate: (id: string, data: any) => void;
}

export function FeatureGridComponent({ id, data, onUpdate }: FeatureGridComponentProps) {
  const updateTitle = (text: string) => {
    onUpdate(id, { ...data, title: text });
  };

  const updateFeature = (index: number, field: string, value: string) => {
    const newFeatures = [...data.features];
    newFeatures[index] = { ...newFeatures[index], [field]: value };
    onUpdate(id, { ...data, features: newFeatures });
  };

  const icons = [Zap, Shield, Rocket];

  return (
    <div className="py-16 px-8">
      <div className="max-w-6xl mx-auto">
        <EditableText
          as="h2"
          initialText={data.title}
          onChange={updateTitle}
          className="text-center mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.features.map((feature, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-lg mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <EditableText
                  as="h3"
                  initialText={feature.title}
                  onChange={(text) => updateFeature(index, 'title', text)}
                  className="mb-2"
                />
                <EditableText
                  as="p"
                  initialText={feature.description}
                  onChange={(text) => updateFeature(index, 'description', text)}
                  className="text-muted-foreground"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
