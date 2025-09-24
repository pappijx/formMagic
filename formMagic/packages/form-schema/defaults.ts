import { FormField, FormSchema, FormSettings, FieldType } from './types';

// Default Form Settings
export const DEFAULT_FORM_SETTINGS: FormSettings = {
  method: 'POST',
  showProgressBar: false,
  allowSaveProgress: false,
  styleAttribute: {
    columns: 1,
    gap: '1rem',
    padding: '1rem',
  },
};

// Default Field Configurations
export const DEFAULT_FIELD_CONFIG: Record<FieldType, Partial<FormField>> = {
  text: {
    type: 'text',
    label: 'Text Field',
    placeholder: 'Enter text...',
    required: false,
    validation: { maxLength: { value: 255 } },
    styling: { width: 'full' },
  },
  email: {
    type: 'email',
    label: 'Email',
    placeholder: 'Enter email address...',
    required: false,
    validation: { pattern: { value: '^[^@]+@[^@]+\\.[^@]+$' } },
    styling: { width: 'full' },
  },
  password: {
    type: 'password',
    label: 'Password',
    placeholder: 'Enter password...',
    required: false,
    validation: { minLength: { value: 6 } },
    styling: { width: 'full' },
  },
  number: {
    type: 'number',
    label: 'Number',
    placeholder: 'Enter number...',
    required: false,
    styling: { width: 'half' },
  },
  tel: {
    type: 'tel',
    label: 'Phone Number',
    placeholder: 'Enter phone number...',
    required: false,
    styling: { width: 'half' },
  },
  url: {
    type: 'url',
    label: 'Website URL',
    placeholder: 'https://example.com',
    required: false,
    styling: { width: 'full' },
  },
  textarea: {
    type: 'textarea',
    label: 'Message',
    placeholder: 'Enter your message...',
    required: false,
    validation: { maxLength: { value: 1000 } },
    styling: { width: 'full' },
  },
  select: {
    type: 'select',
    label: 'Select Option',
    required: false,
    options: [
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
    ],
    styling: { width: 'half' },
  },
  radio: {
    type: 'radio',
    label: 'Choose One',
    required: false,
    options: [
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
    ],
    styling: { width: 'full' },
  },
  checkbox: {
    type: 'checkbox',
    label: 'Select All That Apply',
    required: false,
    options: [
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
    ],
    styling: { width: 'full' },
  },
  date: {
    type: 'date',
    label: 'Date',
    required: false,
    styling: { width: 'half' },
  },
  time: {
    type: 'time',
    label: 'Time',
    required: false,
    styling: { width: 'half' },
  },
  file: {
    type: 'file',
    label: 'Upload File',
    required: false,
    styling: { width: 'full' },
  },
  container: {
    type: 'container',
    label: 'Container',
    helpText: 'Group related fields together',
    required: false,
    styling: { 
      width: 'full',
      columns: 1,
      gap: '1rem'
    },
  },
};

// Default Empty Form
export const DEFAULT_FORM_SCHEMA: FormSchema = {
  id: '',
  name: 'myForm',
  type: 'form',
  title: 'Untitled Form',
  description: '',
  fields: [],
  settings: DEFAULT_FORM_SETTINGS,
};
