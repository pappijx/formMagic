import { Input } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface TextPreviewProps {
  field: FormField;
}

export function TextPreview({ field }: TextPreviewProps) {
  return (
    <Input
      type={field.type as "text" | "email" | "password" | "number" | "tel" | "url"}
      placeholder={field.placeholder}
      disabled
      className="pointer-events-none"
    />
  );
}
