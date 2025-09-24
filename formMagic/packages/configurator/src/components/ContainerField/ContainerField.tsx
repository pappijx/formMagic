import { useDroppable } from "@dnd-kit/core";
import type { FormField } from "@form-magic/form-schema";
import { ContainerHeader, DropZone } from "./components";

interface ContainerFieldProps {
  field: FormField;
  isSelected: boolean;
  onSelect: () => void;
  onFieldSelect: (fieldId: string) => void;
  selectedFieldId: string | null;
  onFieldDelete?: (fieldId: string) => void;
  draggedItemType?: "new-field" | "existing-field" | null;
}

export function ContainerField({
  field,
  isSelected,
  onSelect,
  onFieldSelect,
  selectedFieldId,
  onFieldDelete,
  draggedItemType,
}: ContainerFieldProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `container-${field.id}`,
  });

  const children = field.children || [];
  const showDropFeedback = isOver && draggedItemType === "new-field";

  return (
    <div
      className={`
        border-2 border-dashed rounded-lg p-4 transition-colors duration-150
        ${isSelected ? "border-blue-500 bg-blue-50" : "border-gray-300"}
        ${showDropFeedback ? "border-green-500 bg-green-25" : ""}
      `}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <ContainerHeader field={field} />
      
      <DropZone
        field={field}
        children={children}
        showDropFeedback={showDropFeedback}
        selectedFieldId={selectedFieldId}
        onFieldSelect={onFieldSelect}
        onFieldDelete={onFieldDelete}
        draggedItemType={draggedItemType}
        setNodeRef={setNodeRef}
      />

      {field.helpText && (
        <p className="text-xs text-gray-500 mt-2">{field.helpText}</p>
      )}
    </div>
  );
}
