import type { FormSchema } from "@form-magic/form-schema";
import { getResponsiveColumns } from "@form-magic/form-schema";

export function getFormGridStyles(form: FormSchema, viewport: 'desktop' | 'mobile' = 'desktop'): React.CSSProperties {
  const userColumns = form.settings.styleAttribute?.columns || 1;
  const isMobile = viewport === 'mobile';
  const columns = getResponsiveColumns(userColumns, isMobile);
  const gap = form.settings.styleAttribute?.gap || "1rem";

  return {
    display: "grid",
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gridTemplateRows: "auto", // This ensures rows size to content
    gap: gap,
    ...form.settings.styleAttribute, // Apply any additional CSS
  };
}
