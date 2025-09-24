import type { FormField } from "@form-magic/form-schema";
import { DropFeedback } from "./DropFeedback";
import { EmptyState } from "./EmptyState";
import { FieldGrid } from "./FieldGrid";

interface DropZoneProps {
  field: FormField;
  children: FormField[];
  showDropFeedback: boolean;
  selectedFieldId: string | null;
  onFieldSelect: (fieldId: string) => void;
  onFieldDelete?: (fieldId: string) => void;
  draggedItemType?: "new-field" | "existing-field" | null;
  setNodeRef: (node: HTMLElement | null) => void;
}

export function DropZone({
  field,
  children,
  showDropFeedback,
  selectedFieldId,
  onFieldSelect,
  onFieldDelete,
  draggedItemType,
  setNodeRef,
}: DropZoneProps) {
  return (
    <div
      ref={setNodeRef}
      className={`
        min-h-[120px] p-3 border-2 border-dashed rounded-lg transition-colors duration-150
        ${
          showDropFeedback
            ? "border-green-400 bg-green-50"
            : "border-gray-200"
        }
      `}
    >
      <DropFeedback showDropFeedback={showDropFeedback} />
      
      <EmptyState 
        hasChildren={children.length > 0} 
        showDropFeedback={showDropFeedback} 
      />
      
      <FieldGrid
        field={field}
        children={children}
        selectedFieldId={selectedFieldId}
        onFieldSelect={onFieldSelect}
        onFieldDelete={onFieldDelete}
        draggedItemType={draggedItemType}
      />
    </div>
  );
}
