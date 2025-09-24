import { Checkbox, Label } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface CheckboxPreviewProps {
  field: FormField;
}

export function CheckboxPreview({ field }: CheckboxPreviewProps) {
  return (
    <div className="flex items-center space-x-2">
      <Checkbox disabled className="pointer-events-none" />
      <Label>{field.label}</Label>
    </div>
  );
}
