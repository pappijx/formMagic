import { Card, CardContent } from "@form-magic/ui";
import type { FormSchema } from "@form-magic/form-schema";
import { FormHeader } from "./FormHeader";
import { FormGrid } from "./FormGrid";

interface FormCanvasProps {
  form: FormSchema;
  selectedFieldId: string | null;
  onFieldSelect: (fieldId: string) => void;
  onFormSelect: () => void;
  onFieldDelete?: (fieldId: string) => void;
  draggedItemType?: 'new-field' | 'existing-field' | null;
  viewport?: 'desktop' | 'mobile';
}

export function FormCanvas({
  form,
  selectedFieldId,
  onFieldSelect,
  onFormSelect,
  onFieldDelete,
  draggedItemType,
  viewport = 'desktop',
}: FormCanvasProps) {
  return (
    <Card className="w-fit mx-auto">
      <FormHeader form={form} />
      
      <CardContent>
        <FormGrid
          form={form}
          selectedFieldId={selectedFieldId}
          onFieldSelect={onFieldSelect}
          onFormSelect={onFormSelect}
          onFieldDelete={onFieldDelete}
          draggedItemType={draggedItemType}
          viewport={viewport}
        />
      </CardContent>
    </Card>
  );
}
