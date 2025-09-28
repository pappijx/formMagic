import type { FormSchema, FormField, FormValues } from "./types";

// Generate flattened validation errors using field.accessKey
export function validateFormFlat(
  form: FormSchema,
  data: FormValues
): Record<string, string> {
  const errors: Record<string, string> = {};

  // Recursively validate all fields
  const validateFields = (fields: FormField[], parentData: any = data) => {
    fields.forEach((field) => {
      const fieldValue = getNestedValue(data, field.accessKey);

      // Validate current field
      const fieldErrors = validateField(field, fieldValue);
      if (fieldErrors.length > 0) {
        errors[field.accessKey] = fieldErrors[0]; // Use first error
      }

      // Recursively validate container children
      if (field.type === "container" && field.children) {
        validateFields(field.children, parentData);
      }
    });
  };

  validateFields(form.fields);
  return errors;
}

// Validate a single field
function validateField(field: FormField, value: any): string[] {
  const fieldErrors: string[] = [];

  // Configuration validation for option-based fields
  if (
    field.type === "select" ||
    field.type === "radio" ||
    field.type === "checkbox"
  ) {
    const options = field.options || [];
    // Must have at least one option
    if (options.length === 0) {
      fieldErrors.push("Please configure at least one option");
      return fieldErrors;
    }
    // Each option must have non-empty label and value
    const hasInvalid = options.some(
      (opt) =>
        !opt ||
        !opt.label ||
        opt.label.trim() === "" ||
        !opt.value ||
        opt.value.trim() === ""
    );
    if (hasInvalid) {
      fieldErrors.push("Each option must have a label and a value");
      return fieldErrors;
    }
    // Values must be unique
    const valueCounts: Record<string, number> = {};
    options.forEach((opt) => {
      const key = opt.value.trim();
      valueCounts[key] = (valueCounts[key] || 0) + 1;
    });
    const hasDuplicate = Object.values(valueCounts).some((count) => count > 1);
    if (hasDuplicate) {
      fieldErrors.push("Option values must be unique");
      return fieldErrors;
    }
  }

  // Required validation
  if (field.validation?.required?.value) {
    const isNumberField = field.type === "number";
    const numericValue = isNumberField ? Number(value) : undefined;
    const isNaNNumber = isNumberField && Number.isNaN(numericValue);

    const isEmpty =
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "") ||
      (Array.isArray(value) && value.length === 0) ||
      isNaNNumber ||
      // Handle FileList or any object with numeric length property
      (typeof value === "object" &&
        value !== null &&
        "length" in (value as any) &&
        typeof (value as any).length === "number" &&
        (value as any).length === 0);

    if (isEmpty) {
      fieldErrors.push(
        field.validation.required.message || `${field.label} is required`
      );
    }
  }

  // Pattern validation
  if (field.validation?.pattern?.value && value) {
    try {
      // Handle both RegExp object and string pattern
      const regex =
        typeof field.validation.pattern.value === "string"
          ? new RegExp(field.validation.pattern.value)
          : field.validation.pattern.value;

      if (!regex.test(String(value))) {
        fieldErrors.push(field.validation.pattern.message || "Invalid format");
      }
    } catch (error) {
      // Invalid regex pattern, skip validation
    }
  }

  // Email validation (if email type and validation enabled)
  if (field.type === "email" && field.validation?.email?.value && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(value))) {
      fieldErrors.push(
        field.validation.email.message || "Invalid email format"
      );
    }
  }

  // Min/Max length validation
  if (field.validation?.minLength?.value && value) {
    if (String(value).length < field.validation.minLength.value) {
      fieldErrors.push(
        field.validation.minLength.message ||
          `Must be at least ${field.validation.minLength.value} characters`
      );
    }
  }

  if (field.validation?.maxLength?.value && value) {
    if (String(value).length > field.validation.maxLength.value) {
      fieldErrors.push(
        field.validation.maxLength.message ||
          `Must be no more than ${field.validation.maxLength.value} characters`
      );
    }
  }

  // Min/Max value validation for numbers
  if (field.type === "number" && value !== undefined && value !== "") {
    const numValue = Number(value);
    if (Number.isFinite(numValue)) {
      if (
        field.validation?.min?.value !== undefined &&
        numValue < field.validation.min.value
      ) {
        fieldErrors.push(
          field.validation.min.message ||
            `Must be at least ${field.validation.min.value}`
        );
      }

      if (
        field.validation?.max?.value !== undefined &&
        numValue > field.validation.max.value
      ) {
        fieldErrors.push(
          field.validation.max.message ||
            `Must be no more than ${field.validation.max.value}`
        );
      }
    }
  }

  return fieldErrors;
}

// Get nested value using dot notation path
function getNestedValue(obj: any, path: string): any {
  return path.split(".").reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : undefined;
  }, obj);
}

// Convert flat errors to React Hook Form format
export function convertToRHFErrors(flatErrors: Record<string, string>) {
  const rhfErrors: any = {};

  Object.entries(flatErrors).forEach(([path, message]) => {
    const keys = path.split(".");
    let current = rhfErrors;

    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }

    current[keys[keys.length - 1]] = { message };
  });

  return rhfErrors;
}
