import { Label } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface FieldLabelProps {
  field: FormField;
}

export function FieldLabel({ field }: FieldLabelProps) {
  return (
    <Label className="text-sm font-medium">
      {field.label}
      {field.validation?.required?.value && (
        <span className="text-red-500 ml-1">*</span>
      )}
    </Label>
  );
}
