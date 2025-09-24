import { Input } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface DateTimePreviewProps {
  field: FormField;
}

export function DateTimePreview({ field }: DateTimePreviewProps) {
  if (field.type === "date") {
    return <Input type="date" disabled className="pointer-events-none" />;
  }
  
  if (field.type === "time") {
    return <Input type="time" disabled className="pointer-events-none" />;
  }
  
  if (field.type === "file") {
    return <Input type="file" disabled className="pointer-events-none" />;
  }

  // Default fallback
  return (
    <Input
      placeholder={field.placeholder}
      disabled
      className="pointer-events-none"
    />
  );
}
