import { useDraggable } from "@dnd-kit/core";
import type { FieldType } from "@form-magic/form-schema";

interface DraggableFieldProps {
  fieldType: FieldType;
  label: string;
  icon: string;
}

export function DraggableField({ fieldType, label, icon }: DraggableFieldProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: `palette-${fieldType}`,
      data: {
        type: "new-field",
        fieldType,
      },
    });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        p-3 border rounded-lg cursor-grab hover:bg-gray-50 transition-colors
        ${isDragging ? "opacity-50" : ""}
      `}
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="text-2xl">{icon}</span>
        <span className="text-xs font-medium">{label}</span>
      </div>
    </div>
  );
}
