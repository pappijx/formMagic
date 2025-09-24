import type { FormField } from "@form-magic/form-schema";

interface ContainerHeaderProps {
  field: FormField;
}

export function ContainerHeader({ field }: ContainerHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <span className="text-lg">📦</span>
        <span className="font-medium">{field.label}</span>
        {field.isComponent && (
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
            Component
          </span>
        )}
      </div>
    </div>
  );
}
