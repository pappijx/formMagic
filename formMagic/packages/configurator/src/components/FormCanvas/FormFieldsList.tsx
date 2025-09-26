import { SortableContext, rectSwappingStrategy } from "@dnd-kit/sortable";
import type { FormField } from "@form-magic/form-schema";
import { SortableField } from "../SortableField";

interface FormFieldsListProps {
  fields: FormField[];
  selectedFieldId: string | null;
  onFieldSelect: (fieldId: string) => void;
  onFieldDelete?: (fieldId: string) => void;
  draggedItemType?: "new-field" | "existing-field" | null;
  viewport?: 'desktop' | 'mobile';
}

export function FormFieldsList({
  fields,
  selectedFieldId,
  onFieldSelect,
  onFieldDelete,
  draggedItemType,
  viewport = 'desktop',
}: FormFieldsListProps) {
  return (
    <SortableContext
      items={fields.map((field) => field.id)}
      strategy={rectSwappingStrategy}
    >
      {fields.map((field) => (
        <SortableField
          key={field.id}
          field={field}
          isSelected={selectedFieldId === field.id}
          onSelect={() => onFieldSelect(field.id)}
          onDelete={onFieldDelete ? () => onFieldDelete(field.id) : undefined}
          onFieldSelect={onFieldSelect}
          selectedFieldId={selectedFieldId}
          onFieldDelete={onFieldDelete}
          draggedItemType={draggedItemType}
          viewport={viewport}
        />
      ))}
    </SortableContext>
  );
}
