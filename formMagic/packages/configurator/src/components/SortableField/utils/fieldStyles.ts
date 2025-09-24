import type { FormField } from "@form-magic/form-schema";

export function getFieldStyles(field: FormField): React.CSSProperties {
  const columnSpan = field.styleAttribute?.columnSpan || 1;
  const { columnSpan: _, ...otherStyles } = field.styleAttribute || {};
  
  return {
    gridColumn: `span ${columnSpan}`,
    ...otherStyles, // Apply any additional CSS (excluding columnSpan)
  };
}
