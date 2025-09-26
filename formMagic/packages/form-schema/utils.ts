import { FormField, FormSchema, FieldType, FormValues } from './types';
import { DEFAULT_FIELD_CONFIG, DEFAULT_FORM_SCHEMA } from './defaults';

// Generate unique ID
export function generateId(): string {
  return `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Helper function to find field path by ID
function findFieldPath(fields: FormField[], targetId: string, currentPath: number[] = []): number[] | null {
  for (let i = 0; i < fields.length; i++) {
    const field = fields[i];
    const fieldPath = [...currentPath, i];
    
    if (field.id === targetId) {
      return fieldPath;
    }
    
    if (field.children) {
      const found = findFieldPath(field.children, targetId, fieldPath);
      if (found) return found;
    }
  }
  return null;
}

// Create new field with default configuration
export function createNewField(type: FieldType, path: number[] = [], parentId?: string, form?: FormSchema): FormField {
  const defaultConfig = DEFAULT_FIELD_CONFIG[type] || DEFAULT_FIELD_CONFIG.text;
  const fieldId = generateId();
  const fieldName = `field_${fieldId.slice(-4)}`;
  
  // Generate proper nested path for container children
  let fieldPath: number[];
  let parentContainer: FormField | null = null;
  
  if (parentId && form) {
    // Find parent container using ID first to get its path
    parentContainer = getFieldById(form, parentId);
    if (parentContainer) {
      const childIndex = parentContainer.children?.length || 0;
      fieldPath = [...parentContainer.path, childIndex];
    } else {
      fieldPath = [...path];
    }
  } else {
    fieldPath = [...path];
  }
  
  const field: FormField = {
    id: fieldId,
    path: fieldPath,
    accessKey: fieldName,
    parentId,
    name: fieldName,
    type,
    label: defaultConfig.label || 'Field',
    placeholder: defaultConfig.placeholder || '',
    helpText: defaultConfig.helpText || '',
    required: defaultConfig.required || false,
    validation: defaultConfig.validation || {},
    styling: defaultConfig.styling || { width: 'full' },
    options: defaultConfig.options || undefined,
    defaultValue: defaultConfig.defaultValue,
  } as FormField;

  if (form) {
    // Build parent chain from path for accessKey generation
    const parentChain: FormField[] = [];
    if (fieldPath.length > 1) {
      // Walk up the path to build parent chain
      for (let i = 0; i < fieldPath.length - 1; i++) {
        const parentPath = fieldPath.slice(0, i + 1);
        const parent = getFieldByPath(form.fields, parentPath);
        if (parent) {
          parentChain.push(parent);
        }
      }
    }
    field.accessKey = generateAccessKey(form, field, parentChain);
  }
  
  return field;
}

// Create new form schema
export function createNewForm(title?: string): FormSchema {
  return {
    ...DEFAULT_FORM_SCHEMA,
    id: generateId(),
    title: title || DEFAULT_FORM_SCHEMA.title,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

// Add field to form
export function addFieldToForm(form: FormSchema, field: FormField): FormSchema {
  return {
    ...form,
    fields: [...form.fields, field],
    updatedAt: new Date().toISOString(),
  };
}

// Add field to form at specific index
export function addFieldToFormAtIndex(form: FormSchema, field: FormField, index?: number): FormSchema {
  const fields = [...form.fields];
  if (index !== undefined) {
    fields.splice(index, 0, field);
  } else {
    fields.push(field);
  }
  
  return {
    ...form,
    fields,
    updatedAt: new Date().toISOString(),
  };
}

// Remove field by path
export function removeFieldByPath(form: FormSchema, fieldPath: number[]): FormSchema {
  const updateFieldPaths = (fields: FormField[], basePath: number[] = []): FormField[] => {
    return fields.map((field, index) => ({
      ...field,
      path: [...basePath, index],
      children: field.children ? updateFieldPaths(field.children, [...basePath, index]) : undefined,
    }));
  };

  const fields = [...form.fields];
  
  if (fieldPath.length === 1) {
    fields.splice(fieldPath[0], 1);
  } else {
    let target = fields;
    for (let i = 0; i < fieldPath.length - 1; i++) {
      const field = target[fieldPath[i]];
      if (field?.children) {
        target = field.children;
      }
    }
    target.splice(fieldPath[fieldPath.length - 1], 1);
  }
  
  // Update all field paths after removal
  const updatedFields = updateFieldPaths(fields);
  
  return {
    ...form,
    fields: updatedFields,
    updatedAt: new Date().toISOString(),
  };
}

// Remove field from form
export function removeFieldFromForm(form: FormSchema, fieldId: string): FormSchema {
  const fieldPath = findFieldPath(form.fields, fieldId);
  return fieldPath ? removeFieldByPath(form, fieldPath) : form;
}

// Update field by path
export function updateFieldByPath(form: FormSchema, fieldPath: number[], updates: Partial<FormField>): FormSchema {
  const updateAtPath = (fields: FormField[], path: number[], currentDepth: number = 0): FormField[] => {
    if (currentDepth === path.length - 1) {
      // We're at the target field level
      const targetIndex = path[currentDepth];
      return fields.map((field, index) => 
        index === targetIndex ? { ...field, ...updates } : field
      );
    }
    
    // Navigate deeper
    const currentIndex = path[currentDepth];
    return fields.map((field, index) => {
      if (index === currentIndex && field.children) {
        return {
          ...field,
          children: updateAtPath(field.children, path, currentDepth + 1)
        };
      }
      return field;
    });
  };

  return {
    ...form,
    fields: updateAtPath(form.fields, fieldPath, 0),
    updatedAt: new Date().toISOString(),
  };
}

// Reorder fields
export function reorderFields(form: FormSchema, fromIndex: number, toIndex: number): FormSchema {
  const fields = [...form.fields];
  const [movedField] = fields.splice(fromIndex, 1);
  fields.splice(toIndex, 0, movedField);
  
  const updatedFields = fields.map((field, index) => ({
    ...field,
    path: [index],
  }));

  return {
    ...form,
    fields: updatedFields,
    updatedAt: new Date().toISOString(),
  };
}

// Reorder fields by path (for container children)
export function reorderFieldsByPath(form: FormSchema, containerPath: number[], fromIndex: number, toIndex: number): FormSchema {
  const updateAtPath = (fields: FormField[], path: number[], currentDepth: number = 0): FormField[] => {
    if (currentDepth === path.length) {
      // We're at the target container level - reorder its children
      const reorderedFields = [...fields];
      const [movedField] = reorderedFields.splice(fromIndex, 1);
      reorderedFields.splice(toIndex, 0, movedField);
      
      // Update paths for reordered children
      return reorderedFields.map((field, index) => ({
        ...field,
        path: [...path, index]
      }));
    }
    
    // Navigate deeper
    const currentIndex = path[currentDepth];
    return fields.map((field, index) => {
      if (index === currentIndex && field.children) {
        return {
          ...field,
          children: updateAtPath(field.children, path, currentDepth + 1)
        };
      }
      return field;
    });
  };

  return {
    ...form,
    fields: updateAtPath(form.fields, containerPath, 0),
    updatedAt: new Date().toISOString(),
  };
}

// Get field by ID
export function getFieldById(form: FormSchema, fieldId: string): FormField | null {
  const findField = (fields: FormField[]): FormField | null => {
    for (const field of fields) {
      if (field.id === fieldId) return field;
      if (field.children) {
        const found = findField(field.children);
        if (found) return found;
      }
    }
    return null;
  };
  
  return findField(form.fields);
}

// Get field by path
export function getFieldByPath(fields: FormField[], path: number[]): FormField | null {
  let current = fields;
  let field: FormField | null = null;
  
  for (let i = 0; i < path.length; i++) {
    const index = path[i];
    if (index >= current.length) return null;
    
    field = current[index];
    if (i < path.length - 1) {
      if (!field.children) return null;
      current = field.children;
    }
  }
  
  return field;
}

// Generate access key
export function generateAccessKey(form: FormSchema, field: FormField, parentChain: FormField[] = []): string {
  // Build the access key from form name + component parents + field name
  const componentParents = parentChain.filter(parent => parent.isComponent);
  const parentNames = componentParents.map(parent => parent.name);
  
  return [form.name, ...parentNames, field.name].join('.');
}

// Update all field paths
export function updateAllFieldPaths(form: FormSchema): FormSchema {
  const updatePaths = (fields: FormField[], currentPath: number[] = []): FormField[] => {
    return fields.map((field, index) => ({
      ...field,
      path: [...currentPath, index],
      children: field.children ? updatePaths(field.children, [...currentPath, index]) : undefined,
    }));
  };

  return {
    ...form,
    fields: updatePaths(form.fields),
    updatedAt: new Date().toISOString(),
  };
}

// Update all field access keys
export function updateAllFieldAccessKeys(form: FormSchema): FormSchema {
  const updateKeys = (fields: FormField[], parentChain: FormField[] = []): FormField[] => {
    return fields.map(field => ({
      ...field,
      accessKey: generateAccessKey(form, field, parentChain),
      children: field.children ? updateKeys(field.children, [...parentChain, field]) : undefined,
    }));
  };

  return {
    ...form,
    fields: updateKeys(form.fields),
    updatedAt: new Date().toISOString(),
  };
}

// Validate form values
export function validateFormValues(schema: FormSchema, values: FormValues): Record<string, string[]> {
  const errors: Record<string, string[]> = {};
  
  schema.fields.forEach(field => {
    const value = values[field.id];
    const fieldErrors: string[] = [];

    if (field.validation?.required?.value && (!value || (typeof value === 'string' && value.trim() === ''))) {
      fieldErrors.push(field.validation.required.message || `${field.label} is required`);
    }

    if (fieldErrors.length > 0) {
      errors[field.id] = fieldErrors;
    }
  });

  return errors;
}

// Check if form is valid
export function isFormValid(schema: FormSchema, values: FormValues): boolean {
  const errors = validateFormValues(schema, values);
  return Object.keys(errors).length === 0;
}

// Responsive utilities
export const getResponsiveColumns = (
  userColumns: number = 1, 
  isMobile: boolean = false
): number => {
  return isMobile ? 1 : userColumns;
};

export const isMobileViewport = (): boolean => {
  return typeof window !== 'undefined' && window.innerWidth <= 768;
};

// Auto-adjust field column spans when form columns change
export const adjustFieldColumnSpans = (fields: FormField[], maxColumns: number): FormField[] => {
  return fields.map(field => {
    const currentSpan = field.styleAttribute?.columnSpan || 1;
    const adjustedSpan = Math.min(currentSpan, maxColumns);
    
    return {
      ...field,
      styleAttribute: {
        ...field.styleAttribute,
        columnSpan: adjustedSpan as 1 | 2 | 3,
      },
      // Recursively adjust children if it's a container
      children: field.children ? adjustFieldColumnSpans(field.children, maxColumns) : field.children,
    };
  });
};
