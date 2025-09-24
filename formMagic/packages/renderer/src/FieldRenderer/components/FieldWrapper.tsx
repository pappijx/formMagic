import type { FormField } from "@form-magic/form-schema";
import { FieldLabel } from "./FieldLabel";
import { FieldError } from "./FieldError";

interface FieldWrapperProps {
  field: FormField;
  fieldError: any;
  children: React.ReactNode;
}

export function FieldWrapper({ field, fieldError, children }: FieldWrapperProps) {
  const { columnSpan, ...otherStyles } = field.styleAttribute || {};
  
  const fieldStyle = {
    gridColumn: columnSpan ? `span ${columnSpan}` : "span 1",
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
