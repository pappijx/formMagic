import type { FormField } from "@form-magic/form-schema";

export function getRegisterOptions(field: FormField) {
  return {
    required: field.validation?.required?.value
      ? field.validation.required.message || `${field.label} is required`
      : false,
    minLength: field.validation?.minLength
      ? {
          value: field.validation.minLength.value,
          message: field.validation.minLength.message || `${field.label} must be at least ${field.validation.minLength.value} characters`,
        }
      : undefined,
    maxLength: field.validation?.maxLength
      ? {
          value: field.validation.maxLength.value,
          message: field.validation.maxLength.message || `${field.label} must be no more than ${field.validation.maxLength.value} characters`,
        }
      : undefined,
    min: field.validation?.min
      ? {
          value: field.validation.min.value,
          message: field.validation.min.message || `${field.label} must be at least ${field.validation.min.value}`,
        }
      : undefined,
    max: field.validation?.max
      ? {
          value: field.validation.max.value,
          message: field.validation.max.message || `${field.label} must be no more than ${field.validation.max.value}`,
        }
      : undefined,
    pattern: field.validation?.pattern
      ? {
          value: new RegExp(field.validation.pattern.value),
          message: field.validation.pattern.message || `${field.label} format is invalid`,
        }
      : undefined,
  };
}

export function getNestedError(errors: any, path: string) {
  return path.split(".").reduce((current, key) => {
    return current && current[key] ? current[key] : undefined;
  }, errors);
}
