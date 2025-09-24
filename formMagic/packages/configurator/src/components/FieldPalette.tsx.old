import { useDraggable } from "@dnd-kit/core";
import { Card, CardHeader, CardTitle, CardContent, Input } from "@form-magic/ui";
import type { FieldType } from "@form-magic/form-schema";
import { useState } from "react";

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
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFields = FIELD_TYPES.filter(field =>
    field.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    field.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 p-4">
        <div className="mb-4">
          <Input
            placeholder="Search fields..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>
        <div
          className="grid grid-cols-2 gap-2"
          onDragStart={(e) => e.preventDefault()}
        >
          {filteredFields.map((field) => (
            <DraggableField
              key={field.type}
              fieldType={field.type}
              label={field.label}
              icon={field.icon}
            />
          ))}
        </div>
        {filteredFields.length === 0 && searchTerm && (
          <div className="text-center text-gray-500 text-sm mt-4">
            No fields found for "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  );
}
