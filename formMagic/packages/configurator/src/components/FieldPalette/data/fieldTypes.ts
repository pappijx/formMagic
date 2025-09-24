import type { FieldType } from "@form-magic/form-schema";

export const FIELD_TYPES: { type: FieldType; label: string; icon: string }[] = [
  { type: "text", label: "Text Input", icon: "📝" },
  { type: "email", label: "Email", icon: "📧" },
  { type: "password", label: "Password", icon: "🔒" },
  { type: "number", label: "Number", icon: "🔢" },
  { type: "tel", label: "Phone", icon: "📞" },
  { type: "url", label: "URL", icon: "🔗" },
  { type: "textarea", label: "Textarea", icon: "📄" },
  { type: "select", label: "Select", icon: "📋" },
  { type: "radio", label: "Radio Group", icon: "🔘" },
  { type: "checkbox", label: "Checkbox", icon: "☑️" },
  { type: "date", label: "Date", icon: "📅" },
  { type: "time", label: "Time", icon: "⏰" },
  { type: "file", label: "File Upload", icon: "📎" },
  { type: "container", label: "Container", icon: "📦" },
];
