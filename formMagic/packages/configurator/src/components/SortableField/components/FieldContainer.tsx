import type { FormField } from "@form-magic/form-schema";
import { FieldRenderer } from "../../FieldRenderer";
import { ContainerField } from "../../ContainerField";

interface FieldContainerProps {
  field: FormField;
  isSelected: boolean;
  onSelect: () => void;
  onFieldSelect?: (fieldId: string) => void;
  selectedFieldId?: string | null;
  onFieldDelete?: (fieldId: string) => void;
  draggedItemType?: 'new-field' | 'existing-field' | null;
}

export function FieldContainer({
  field,
  isSelected,
  onSelect,
  onFieldSelect,
  selectedFieldId,
  onFieldDelete,
  draggedItemType,
}: FieldContainerProps) {
  if (field.type === 'container') {
    return (
      <ContainerField
        field={field}
        isSelected={isSelected}
        onSelect={onSelect}
        onFieldSelect={onFieldSelect || (() => {})}
        selectedFieldId={selectedFieldId || null}
        onFieldDelete={onFieldDelete}
        draggedItemType={draggedItemType}
      />
    );
  }

  return (
    <FieldRenderer
      field={field}
      isSelected={isSelected}
      onSelect={onSelect}
    />
  );
}
