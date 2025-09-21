import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  createNewForm,
  createNewField,
  addFieldToForm,
  addFieldToFormAtIndex,
  updateFieldInForm,
  removeFieldFromForm,
  removeFieldByPath,
  reorderFields,
  generateAccessKey,
  updateAllFieldAccessKeys,
  getFieldByPath,
  type FormSchema,
  type FormField,
  type FieldType,
} from "@form-magic/form-schema";
import type { BuilderState, DragItem } from "../types";

export const useBuilderStore = create<BuilderState>()(
  persist(
    (set, get) => ({
  // Initial state
  currentForm: createNewForm("New Form"),
  selectedFieldId: null,
  draggedItem: null,
  previewMode: false,

  // UI Actions
  setCurrentForm: (form: FormSchema) => set({ currentForm: form }),

  setSelectedField: (fieldId: string | null) =>
    set({ selectedFieldId: fieldId }),

  setDraggedItem: (item: DragItem | null) => set({ draggedItem: item }),

  setPreviewMode: (enabled: boolean) => set({ previewMode: enabled }),

  // Form Actions
  updateForm: (updates: Partial<FormSchema>) => {
    const { currentForm } = get();
    let updatedForm = {
      ...currentForm,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    // If form name changed, update all field accessKeys
    if (updates.name && updates.name !== currentForm.name) {
      updatedForm = updateAllFieldAccessKeys(updatedForm);
    }

    set({ currentForm: updatedForm });
  },
  addField: (fieldType: FieldType, index?: number) => {
    const { currentForm } = get();
    const path = index !== undefined ? [index] : [currentForm.fields.length];
    const newField = createNewField(fieldType, path, undefined, currentForm);

    const updatedForm =
      index !== undefined
        ? addFieldToFormAtIndex(currentForm, newField, index)
        : addFieldToForm(currentForm, newField);

    set({ currentForm: updatedForm, selectedFieldId: newField.id });
  },

  updateField: (fieldId: string, updates: Partial<FormField>) => {
    const { currentForm } = get();

    // Find the field being updated
    const findFieldById = (fields: FormField[], targetId: string): FormField | null => {
      for (const field of fields) {
        if (field.id === targetId) return field;
        if (field.children) {
          const found = findFieldById(field.children, targetId);
          if (found) return found;
        }
      }
      return null;
    };

    const field = findFieldById(currentForm.fields, fieldId);
    if (!field) return;

    const finalUpdates = { ...updates };

    const updatedForm = updateFieldInForm(currentForm, fieldId, finalUpdates);
    set({ currentForm: updatedForm });
  },

  removeField: (fieldId: string) => {
    const { currentForm, selectedFieldId } = get();

    console.log("🗑️ Removing field:", fieldId);
    console.log("📋 Full form structure:");
    console.log(JSON.stringify(currentForm, null, 2));
    
    // Find field by ID to get its path
    const findFieldById = (fields: FormField[], targetId: string): FormField | null => {
      for (const field of fields) {
        if (field.id === targetId) return field;
        if (field.children) {
          const found = findFieldById(field.children, targetId);
          if (found) return found;
        }
      }
      return null;
    };
    
    const fieldToRemove = findFieldById(currentForm.fields, fieldId);
    if (!fieldToRemove) {
      console.warn('Field not found:', fieldId);
      return;
    }
    
    console.log(`🎯 Found field at path [${fieldToRemove.path.join(',')}]`);
    
    // Use path-based removal directly
    const updatedForm = removeFieldByPath(currentForm, fieldToRemove.path);
    
    const shouldClearSelection = selectedFieldId === fieldId;
    
    set({ 
      currentForm: updatedForm, 
      selectedFieldId: shouldClearSelection ? null : selectedFieldId 
    });
  },

  reorderFields: (fromIndex: number, toIndex: number) => {
    const { currentForm } = get();
    const updatedForm = reorderFields(currentForm, fromIndex, toIndex);
    set({ currentForm: updatedForm });
  },
    }),
    {
      name: 'form-builder-storage',
      partialize: (state) => ({ 
        currentForm: state.currentForm 
      }),
    }
  )
);
