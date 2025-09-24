import { Textarea } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface TextareaPreviewProps {
  field: FormField;
}

export function TextareaPreview({ field }: TextareaPreviewProps) {
  return (
    <Textarea
      placeholder={field.placeholder}
      disabled
      className="pointer-events-none"
      rows={3}
    />
  );
}
