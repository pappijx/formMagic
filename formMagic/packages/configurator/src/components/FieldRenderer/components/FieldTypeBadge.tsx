import type { FormField } from "@form-magic/form-schema";

interface FieldTypeBadgeProps {
  field: FormField;
}

export function FieldTypeBadge({ field }: FieldTypeBadgeProps) {
  return (
    <span className="text-xs text-gray-500 capitalize bg-gray-100 px-2 py-1 rounded">
      {field.type}
    </span>
  );
}
