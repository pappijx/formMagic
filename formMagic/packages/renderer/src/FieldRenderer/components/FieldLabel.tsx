import { Label } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface FieldLabelProps {
  field: FormField;
}

export function FieldLabel({ field }: FieldLabelProps) {
  return (
    <Label
      htmlFor={field.accessKey}
      className="block text-sm font-medium mb-1"
    >
      {field.label}
      {field.validation?.required?.value && (
        <span className="text-red-500 ml-1">*</span>
      )}
    </Label>
  );
}
