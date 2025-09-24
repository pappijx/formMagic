import type { FormSchema } from "@form-magic/form-schema";

export function getFormGridStyles(form: FormSchema): React.CSSProperties {
  const columns = form.settings.styleAttribute?.columns || 1;
  const gap = form.settings.styleAttribute?.gap || "1rem";

  return {
    display: "grid",
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gridTemplateRows: "auto", // This ensures rows size to content
    gap: gap,
    ...form.settings.styleAttribute, // Apply any additional CSS
  };
}
