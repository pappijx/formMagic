import type { FieldType } from "@form-magic/form-schema";
import { DraggableField } from "./DraggableField";

interface FieldGridProps {
  fields: { type: FieldType; label: string; icon: string }[];
  searchTerm: string;
}

export function FieldGrid({ fields, searchTerm }: FieldGridProps) {
  return (
    <>
      <div
        className="grid grid-cols-2 gap-2 overflow-x-hidden"
        onDragStart={(e) => e.preventDefault()}
      >
        {fields.map((field) => (
          <DraggableField
            key={field.type}
            fieldType={field.type}
            label={field.label}
            icon={field.icon}
          />
        ))}
      </div>
      {fields.length === 0 && searchTerm && (
        <div className="text-center text-gray-500 text-sm mt-4">
          No fields found for "{searchTerm}"
        </div>
      )}
    </>
  );
}
