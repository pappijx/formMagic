import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  createNewForm,
  createNewField,
  addFieldToForm,
  addFieldToFormAtIndex,
  updateFieldByPath,
  removeFieldFromForm,
  removeFieldByPath,
  reorderFields,
  reorderFieldsByPath,
  generateAccessKey,
  updateAllFieldAccessKeys,
  updateAllFieldPaths,
  getFieldByPath,
  type FormSchema,
  type FormField,
  type FieldType,
} from "@form-magic/form-schema";

interface BuilderState {
  currentForm: FormSchema;
  selectedFieldId: string | null;
  draggedItem: any;
  previewMode: boolean;

  // Actions
  setCurrentForm: (form: FormSchema) => void;
  setSelectedField: (fieldId: string | null) => void;
  updateForm: (updates: Partial<FormSchema>) => void;
  resetForm: () => void;
  addField: (fieldType: FieldType, index?: number) => void;
  updateField: (fieldId: string, updates: Partial<FormField>) => void;
  removeField: (fieldId: string) => void;
  reorderFields: (fromIndex: number, toIndex: number) => void;
  reorderFieldsByPath: (containerPath: number[], fromIndex: number, toIndex: number) => void;
  loadFromLocalStorage: () => boolean;
}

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
          const updatedFormWithKeys = updateAllFieldAccessKeys(updatedForm);
          updatedForm = {
            ...updatedFormWithKeys,
            updatedAt: new Date().toISOString(),
          };
        }

        set({ currentForm: updatedForm });
      },

      resetForm: () => {
        const newForm = createNewForm();
        set({ currentForm: newForm, selectedFieldId: null });
      },

      addField: (fieldType: FieldType, index?: number) => {
        const { currentForm } = get();
        const path = index !== undefined ? [index] : [currentForm.fields.length];
        const newField = createNewField(fieldType, path, undefined, currentForm);

        let updatedForm =
          index !== undefined
            ? addFieldToFormAtIndex(currentForm, newField, index)
            : addFieldToForm(currentForm, newField);

        // Update all field paths to ensure correct positioning
        updatedForm = updateAllFieldPaths(updatedForm);

        set({ currentForm: updatedForm, selectedFieldId: newField.id });
      },

      updateField: (fieldId: string, updates: Partial<FormField>) => {
        const { currentForm } = get();

        // Find field by ID to get its path
        const findFieldPath = (fields: FormField[], targetId: string, currentPath: number[] = []): number[] | null => {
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
        };

        const fieldPath = findFieldPath(currentForm.fields, fieldId);
        if (!fieldPath) return;

        // Check if name or isComponent is being updated (affects accessKey)
        const isNameUpdate = 'name' in updates;
        const isComponentUpdate = 'isComponent' in updates;
        const isChildrenUpdate = 'children' in updates;
        
        let updatedForm = updateFieldByPath(currentForm, fieldPath, updates);
        
        // Regenerate all accessKeys if name or isComponent changed
        if (isNameUpdate || isComponentUpdate) {
          const updatedFormWithKeys = updateAllFieldAccessKeys(updatedForm);
          updatedForm = {
            ...updatedFormWithKeys,
            updatedAt: new Date().toISOString(),
          };
        }

        // Update all field paths if children were modified
        if (isChildrenUpdate) {
          updatedForm = updateAllFieldPaths(updatedForm);
        }
        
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
        let updatedForm = reorderFields(currentForm, fromIndex, toIndex);
        updatedForm = updateAllFieldPaths(updatedForm);
        set({ currentForm: updatedForm });
      },

      reorderFieldsByPath: (containerPath: number[], fromIndex: number, toIndex: number) => {
        const { currentForm } = get();
        let updatedForm = reorderFieldsByPath(currentForm, containerPath, fromIndex, toIndex);
        updatedForm = updateAllFieldPaths(updatedForm);
        set({ currentForm: updatedForm });
      },

      // Load form from localStorage
      loadFromLocalStorage: () => {
        try {
          const savedForm = localStorage.getItem('formMagic_currentForm');
          if (savedForm) {
            const parsedForm = JSON.parse(savedForm);
            set({ currentForm: parsedForm });
            console.log('✅ Form loaded from localStorage');
            return true;
          }
        } catch (error) {
          console.error('❌ Failed to load form:', error);
        }
        return false;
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
