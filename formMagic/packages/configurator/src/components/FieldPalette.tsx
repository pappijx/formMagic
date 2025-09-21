import { useDraggable } from "@dnd-kit/core";
import { Card, CardHeader, CardTitle, CardContent } from "@form-magic/ui";
import type { FieldType } from "@form-magic/form-schema";

const FIELD_TYPES: { type: FieldType; label: string; icon: string }[] = [
  { type: "text", label: "Text Input", icon: "📝" },
  { type: "email", label: "Email", icon: "📧" },
  { type: "password", label: "Password", icon: "🔒" },
  { type: "number", label: "Number", icon: "🔢" },
  { type: "tel", label: "Phone", icon: "📞" },
  { type: "url", label: "URL", icon: "🔗" },
  { type: "textarea", label: "Textarea", icon: "📄" },
  { type: "select", label: "Select", icon: "📋" },
  { type: "radio", label: "Radio Group", icon: "🔘" },
  { type: "checkbox", label: "Checkbox", icon: "☑️" },
  { type: "date", label: "Date", icon: "📅" },
  { type: "time", label: "Time", icon: "⏰" },
  { type: "file", label: "File Upload", icon: "📎" },
  { type: "container", label: "Container", icon: "📦" },
];

interface DraggableFieldProps {
  fieldType: FieldType;
  label: string;
  icon: string;
}

function DraggableField({ fieldType, label, icon }: DraggableFieldProps) {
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

export function FieldPalette() {
  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b flex-shrink-0">
        <h2 className="text-lg font-semibold">Field Types</h2>
      </div>
      <div className="flex-1 p-4">
        <div
          className="grid grid-cols-2 gap-2"
          onDragStart={(e) => e.preventDefault()}
        >
          {FIELD_TYPES.map((field) => (
            <DraggableField
              key={field.type}
              fieldType={field.type}
              label={field.label}
              icon={field.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
