import type { FormField } from "@form-magic/form-schema";

export function getFieldStyles(field: FormField, viewport: 'desktop' | 'mobile' = 'desktop'): React.CSSProperties {
  const userColumnSpan = field.styleAttribute?.columnSpan || 1;
  const isMobile = viewport === 'mobile';
  
  // Force span 1 on mobile, use user setting on desktop
  const responsiveColumnSpan = isMobile ? 1 : userColumnSpan;
  
  const { columnSpan: _, ...otherStyles } = field.styleAttribute || {};
  
  return {
    gridColumn: `span ${responsiveColumnSpan}`,
    ...otherStyles, // Apply any additional CSS (excluding columnSpan)
  };
}
