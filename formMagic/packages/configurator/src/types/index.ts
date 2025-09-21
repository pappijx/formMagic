import { FormSchema, FormField, FieldType } from '@form-magic/form-schema';

// Drag and Drop Types
export interface DragItem {
  id: string;
  type: 'field' | 'new-field';
  fieldType?: FieldType;
  field?: FormField;
}

// Builder State
export interface BuilderState {
  // Current form being edited
  currentForm: FormSchema;
  
  // UI State
  selectedFieldId: string | null;
  draggedItem: DragItem | null;
  previewMode: boolean;
  
  // Actions
  setCurrentForm: (form: FormSchema) => void;
  setSelectedField: (fieldId: string | null) => void;
  setDraggedItem: (item: DragItem | null) => void;
  setPreviewMode: (enabled: boolean) => void;
  
  // Form Actions
  updateForm: (updates: Partial<FormSchema>) => void;
  addField: (fieldType: FieldType, index?: number) => void;
  updateField: (fieldId: string, updates: Partial<FormField>) => void;
  removeField: (fieldId: string) => void;
  reorderFields: (fromIndex: number, toIndex: number) => void;
}

// Component Props
export interface FieldPaletteProps {
  onFieldDrag: (fieldType: FieldType) => void;
}

export interface FormCanvasProps {
  form: FormSchema;
  selectedFieldId: string | null;
  onFieldSelect: (fieldId: string) => void;
  onFieldDrop: (fieldType: FieldType, index: number) => void;
  onFieldReorder: (fromIndex: number, toIndex: number) => void;
}

export interface PropertyPanelProps {
  field: FormField | null;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}
