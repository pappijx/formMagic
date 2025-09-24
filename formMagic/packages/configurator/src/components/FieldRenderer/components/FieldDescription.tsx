import type { FormField } from "@form-magic/form-schema";

interface FieldDescriptionProps {
  field: FormField;
}

export function FieldDescription({ field }: FieldDescriptionProps) {
  if (!field.helpText) return null;

  return (
    <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>
  );
}
