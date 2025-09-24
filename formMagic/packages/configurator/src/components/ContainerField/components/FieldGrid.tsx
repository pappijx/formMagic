import { SortableContext, rectSwappingStrategy } from "@dnd-kit/sortable";
import type { FormField } from "@form-magic/form-schema";
import { SortableField } from "../../SortableField";
import { getGridStyles } from "../utils/containerStyles";

interface FieldGridProps {
  field: FormField;
  children: FormField[];
  selectedFieldId: string | null;
  onFieldSelect: (fieldId: string) => void;
  onFieldDelete?: (fieldId: string) => void;
  draggedItemType?: "new-field" | "existing-field" | null;
}

export function FieldGrid({
  field,
  children,
  selectedFieldId,
  onFieldSelect,
  onFieldDelete,
  draggedItemType,
}: FieldGridProps) {
  if (children.length === 0) return null;

  return (
    <div className="gap-4" style={getGridStyles(field)}>
      <SortableContext
        items={children.map((child) => child.id)}
        strategy={rectSwappingStrategy}
      >
        {children.map((child) => (
          <SortableField
            key={child.id}
            field={child}
            isSelected={selectedFieldId === child.id}
            onSelect={() => onFieldSelect(child.id)}
            onDelete={
              onFieldDelete ? () => onFieldDelete(child.id) : undefined
            }
            onFieldSelect={onFieldSelect}
            selectedFieldId={selectedFieldId}
            onFieldDelete={onFieldDelete}
            draggedItemType={draggedItemType}
          />
        ))}
      </SortableContext>
    </div>
  );
}
