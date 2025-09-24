// CSS Properties type (avoiding React dependency)
export type CSSProperties = Record<string, string | number | undefined>;

// Field Types
export type FieldType = 
  | 'text' 
  | 'email' 
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'date'
  | 'time'
  | 'file'
  | 'container';

// Validation Rule Object
export interface ValidationRule<T = any> {
  value: T;
  message?: string;
}

// Field Validation Rules
export interface FieldValidation {
  required?: ValidationRule<boolean>;
  email?: ValidationRule<boolean>;
  minLength?: ValidationRule<number>;
  maxLength?: ValidationRule<number>;
  min?: ValidationRule<number>;
  max?: ValidationRule<number>;
  pattern?: ValidationRule<RegExp | string>;
  url?: ValidationRule<boolean>;
  phone?: ValidationRule<boolean>;
}

// Field Options (for select, radio, checkbox)
export interface FieldOption {
  label: string;
  value: string;
}

// Field Styling
export interface FieldStyling {
  width?: 'full' | 'half' | 'third' | 'quarter';
  className?: string;
  columns?: 1 | 2 | 3;      // For container fields - number of columns
  gap?: string;             // For container fields - gap between columns
  orientation?: 'horizontal' | 'vertical'; // For radio/checkbox groups
}

// Form Field Definition
export interface FormField {
  id: string;
  path: number[];           // Index-based path for efficient access
  accessKey: string;        // Auto-generated path for React Hook Form (formName.childName)
  parentId?: string;        // Parent field ID for nested structures
  name: string;             // User-editable element name for hierarchy
  type: FieldType;
  label: string;
  placeholder?: string;
  helpText?: string;
  required?: boolean;
  validation?: FieldValidation;
  options?: FieldOption[]; // For select, radio, checkbox
  styling?: FieldStyling;
  styleAttribute?: CSSProperties & {
    columnSpan?: 1 | 2 | 3; // How many columns this field should span
  };
  defaultValue?: string | string[] | boolean;
  // Container-specific properties
  children?: FormField[];   // Child fields for containers
  isComponent?: boolean;    // Toggle to make it a separate component in JSON
}

// Form Settings
export interface FormSettings {
  submitUrl?: string;
  method?: 'GET' | 'POST';
  redirectUrl?: string;
  showProgressBar?: boolean;
  allowSaveProgress?: boolean;
  styleAttribute?: CSSProperties & {
    columns?: 1 | 2 | 3; // Custom property for form columns
  };
}

// Complete Form Schema
export interface FormSchema {
  id: string;
  name: string;             // User-editable form name for hierarchy
  type: "form";
  title: string;
  description?: string;
  fields: FormField[];
  settings: FormSettings;
  createdAt?: string;
  updatedAt?: string;
}

// Form Values (runtime data)
export type FormValues = Record<string, any>;

// Form Errors
export type FormErrors = Record<string, string[]>;

// Form State
export interface FormState {
  values: FormValues;
  errors: FormErrors;
  touched: Record<string, boolean>;
  isSubmitting: boolean;
  isValid: boolean;
}
