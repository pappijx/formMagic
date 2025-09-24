import type { FormField } from "@form-magic/form-schema";

interface FieldErrorProps {
  field: FormField;
  fieldError: any;
}

export function FieldError({ field, fieldError }: FieldErrorProps) {
  if (!fieldError) return null;

  return (
    <p className="text-xs text-red-500 mt-1">
      {fieldError.message ||
        (field.validation?.required?.value &&
          field.validation.required.message) ||
        `${field.label} is required`}
    </p>
  );
}
