// Export all types
export type {
  FieldType,
  ValidationRule,
  FieldValidation,
  FieldOption,
  FieldStyling,
  FormField,
  FormSettings,
  FormSchema,
  FormValues,
  FormErrors,
  FormState,
} from './types';

// Export defaults
export {
  DEFAULT_FORM_SETTINGS,
  DEFAULT_FIELD_CONFIG,
  DEFAULT_FORM_SCHEMA,
} from './defaults';

// Export utilities
export {
  generateId,
  createNewField,
  createNewForm,
  addFieldToForm,
  addFieldToFormAtIndex,
  removeFieldFromForm,
  removeFieldByPath,
  updateFieldByPath,
  reorderFields,
  reorderFieldsByPath,
  getFieldById,
  getFieldByPath,
  generateAccessKey,
  updateAllFieldAccessKeys,
  updateAllFieldPaths,
  validateFormValues,
  isFormValid,
  getResponsiveColumns,
  isMobileViewport,
  adjustFieldColumnSpans,
} from './utils';

// Export flat validation utilities
export {
  validateFormFlat,
  convertToRHFErrors,
} from './validation-flat';
