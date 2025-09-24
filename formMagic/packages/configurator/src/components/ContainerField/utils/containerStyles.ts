import type { FormField } from "@form-magic/form-schema";

export function getGridStyles(field: FormField): React.CSSProperties {
  return {
    display: "grid",
    gridTemplateColumns: `repeat(${field.styling?.columns || 1}, 1fr)`,
    gap: field.styling?.gap || "1rem",
  };
}
