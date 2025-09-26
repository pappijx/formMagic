import type { FormField } from "@form-magic/form-schema";
import { FieldLabel } from "./FieldLabel";
import { FieldError } from "./FieldError";
import { useViewport } from "../../ViewportContext";

interface FieldWrapperProps {
  field: FormField;
  fieldError: any;
  children: React.ReactNode;
}

export function FieldWrapper({ field, fieldError, children }: FieldWrapperProps) {
  const { viewport } = useViewport();
  const { columnSpan, ...otherStyles } = field.styleAttribute || {};
  
  // Force span 1 on mobile, use user setting on desktop
  const responsiveColumnSpan = viewport === 'mobile' ? 1 : (columnSpan || 1);
  
  const fieldStyle = {
    gridColumn: `span ${responsiveColumnSpan}`,
    ...otherStyles,
  };

  return (
    <div className="field-wrapper" style={fieldStyle}>
      <FieldLabel field={field} />
      
      {children}
      
      {/* Help Text */}
      {field.helpText && (
        <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>
      )}
      
      <FieldError field={field} fieldError={fieldError} />
    </div>
  );
}
