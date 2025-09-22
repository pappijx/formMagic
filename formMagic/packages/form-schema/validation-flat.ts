import type { FormSchema, FormField, FormValues } from './types';

// Generate flattened validation errors using field.accessKey
export function validateFormFlat(form: FormSchema, data: FormValues): Record<string, string> {
  const errors: Record<string, string> = {};

  // Recursively validate all fields
  const validateFields = (fields: FormField[], parentData: any = data) => {
    fields.forEach(field => {
      const fieldValue = getNestedValue(data, field.accessKey);
      
      // Validate current field
      const fieldErrors = validateField(field, fieldValue);
      if (fieldErrors.length > 0) {
        errors[field.accessKey] = fieldErrors[0]; // Use first error
      }

      // Recursively validate container children
      if (field.type === 'container' && field.children) {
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

  // Required validation
  if (field.validation?.required?.value) {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      fieldErrors.push(
        field.validation.required.message || `${field.label} is required`
      );
    }
  }

  // Pattern validation
  if (field.validation?.pattern?.value && value) {
    try {
      // Handle both RegExp object and string pattern
      const regex = typeof field.validation.pattern.value === 'string' 
        ? new RegExp(field.validation.pattern.value)
        : field.validation.pattern.value;
        
      if (!regex.test(String(value))) {
        fieldErrors.push(
          field.validation.pattern.message || 'Invalid format'
        );
      }
    } catch (error) {
      // Invalid regex pattern, skip validation
    }
  }

  // Email validation (if email type and validation enabled)
  if (field.type === 'email' && field.validation?.email?.value && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(value))) {
      fieldErrors.push(
        field.validation.email.message || 'Invalid email format'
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
  if (field.type === 'number' && value !== undefined && value !== '') {
    const numValue = Number(value);
    
    if (field.validation?.min?.value !== undefined && numValue < field.validation.min.value) {
      fieldErrors.push(
        field.validation.min.message || 
        `Must be at least ${field.validation.min.value}`
      );
    }

    if (field.validation?.max?.value !== undefined && numValue > field.validation.max.value) {
      fieldErrors.push(
        field.validation.max.message || 
        `Must be no more than ${field.validation.max.value}`
      );
    }
  }

  return fieldErrors;
}

// Get nested value using dot notation path
function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : undefined;
  }, obj);
}

// Convert flat errors to React Hook Form format
export function convertToRHFErrors(flatErrors: Record<string, string>) {
  const rhfErrors: any = {};
  
  Object.entries(flatErrors).forEach(([path, message]) => {
    const keys = path.split('.');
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
