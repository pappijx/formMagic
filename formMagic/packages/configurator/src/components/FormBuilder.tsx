import {
  DndContext,
  closestCenter,
  pointerWithin,
  rectIntersection,
  DragOverlay,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { useState } from "react";
import { useBuilderStore } from "../stores/builderStore";
import { FieldPalette } from "./FieldPalette";
import { FormCanvas } from "./FormCanvas";
import { PropertyPanel } from "./PropertyPanel";
import { JsonPreviewModal } from "./JsonPreviewModal";
import { Button } from "@form-magic/ui";
import type { FieldType, FormField } from "@form-magic/form-schema";
import { createNewField } from "@form-magic/form-schema";

// Import field types for drag overlay
const FIELD_TYPES = [
  { type: "text" as const, label: "Text Input", icon: "📝" },
  { type: "email" as const, label: "Email", icon: "📧" },
  { type: "password" as const, label: "Password", icon: "🔒" },
  { type: "number" as const, label: "Number", icon: "🔢" },
  { type: "tel" as const, label: "Phone", icon: "📞" },
  { type: "url" as const, label: "URL", icon: "🔗" },
  { type: "textarea" as const, label: "Textarea", icon: "📄" },
  { type: "select" as const, label: "Select", icon: "📋" },
  { type: "radio" as const, label: "Radio Group", icon: "🔘" },
  { type: "checkbox" as const, label: "Checkbox", icon: "☑️" },
  { type: "date" as const, label: "Date", icon: "📅" },
  { type: "time" as const, label: "Time", icon: "⏰" },
  { type: "file" as const, label: "File Upload", icon: "📎" },
  { type: "container" as const, label: "Container", icon: "📦" },
];

export function FormBuilder() {
  const [showJsonModal, setShowJsonModal] = useState(false);
  const [activeField, setActiveField] = useState<{
    type: FieldType;
    label: string;
    icon: string;
  } | null>(null);

  const {
    currentForm,
    selectedFieldId,
    setSelectedField,
    updateForm,
    addField,
    updateField,
    removeField,
    reorderFields,
  } = useBuilderStore();

  // Helper function to find field by ID recursively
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

  const selectedField = selectedFieldId
    ? findFieldById(currentForm.fields, selectedFieldId)
    : null;

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;

    // Set active field for drag overlay
    if (active.data.current?.type === "new-field") {
      const fieldType = active.data.current.fieldType as FieldType;
      const fieldInfo = FIELD_TYPES.find((f) => f.type === fieldType);
      if (fieldInfo) {
        setActiveField(fieldInfo);
      }
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    // Optional: Add visual feedback during drag
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    // Handle dropping new field from palette
    if (active.data.current?.type === "new-field") {
      const fieldType = active.data.current.fieldType as FieldType;

      // Check if dropping into a container
      if (over.id.toString().startsWith("container-")) {
        const containerId = over.id.toString().replace("container-", "");
        const container = findFieldById(currentForm.fields, containerId);

        if (container && container.type === "container") {
          // Create new field for container
          const newField = createNewField(
            fieldType,
            [],
            containerId,
            currentForm
          );

          // Generate correct accessKey based on container component status
          if (container.isComponent) {
            newField.accessKey = `${currentForm.name}.${container.name}.${newField.name}`;
          } else {
            newField.accessKey = `${currentForm.name}.${newField.name}`;
          }

          // Add field to container's children
          const updatedContainer = {
            ...container,
            children: [...(container.children || []), newField],
          };

          // Update the container field in the form
          updateField(containerId, updatedContainer);
          setSelectedField(newField.id);
          return;
        }
      }

      if (over.id === "form-canvas") {
        // Drop at the end
        addField(fieldType);
      } else {
        // Drop at specific position (if we implement drop zones)
        addField(fieldType);
      }
      return;
    }

    // Handle reordering existing fields
    if (active.id !== over.id) {
      const oldIndex = currentForm.fields.findIndex(
        (field) => field.id === active.id
      );
      const newIndex = currentForm.fields.findIndex(
        (field) => field.id === over.id
      );

      if (oldIndex !== -1 && newIndex !== -1) {
        reorderFields(oldIndex, newIndex);
      }
    }

    // Clear active field
    setActiveField(null);
  };

  const handleFieldUpdate = (updates: Partial<FormField>) => {
    if (selectedFieldId) {
      updateField(selectedFieldId, updates);
    }
  };

  const handleFieldDelete = () => {
    if (selectedFieldId) {
      removeField(selectedFieldId);
    }
  };

  return (
    <div className="h-screen w-screen bg-gray-50 flex overflow-hidden">
      <DndContext
        collisionDetection={pointerWithin}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        {/* Left Sidebar - Field Palette */}
        <div className="w-64 bg-white border-r flex-shrink-0 overflow-hidden">
          <FieldPalette />
        </div>

        {/* Main Canvas Area with Toolbar */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Toolbar - spans only form width */}
          <div className="bg-white border-b px-4 py-2 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-4">
              <h1 className="text-lg font-semibold">Form Builder</h1>
              <span className="text-sm text-gray-500">
                {currentForm.fields.length} fields
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open('/preview', '_blank')}
              >
                👁️ Preview Form
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowJsonModal(true)}
              >
                📄 View JSON
              </Button>
            </div>
          </div>

          {/* Form Canvas */}
          <div className="flex-1 h-full p-4 overflow-auto">
            <FormCanvas
              form={currentForm}
              selectedFieldId={selectedFieldId}
              onFieldSelect={setSelectedField}
              onFormSelect={() => setSelectedField(null)}
              onFieldDelete={removeField}
            />
          </div>
        </div>

        {/* Right Sidebar - Property Panel */}
        <div className="w-64 bg-white border-l flex-shrink-0 overflow-auto">
          <PropertyPanel
            field={selectedField}
            form={currentForm}
            onFieldUpdate={handleFieldUpdate}
            onFormUpdate={updateForm}
            onFieldDelete={handleFieldDelete}
          />
        </div>

        {/* Drag Overlay - Inside DndContext */}
        <DragOverlay dropAnimation={null}>
          {activeField ? (
            <div className="bg-white border-2 border-blue-500 rounded-lg p-3 shadow-xl pointer-events-none">
              <div className="flex items-center gap-2">
                <span className="text-lg">{activeField.icon}</span>
                <span className="font-medium text-sm">{activeField.label}</span>
              </div>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* JSON Preview Modal */}
      <JsonPreviewModal
        form={currentForm}
        isOpen={showJsonModal}
        onClose={() => setShowJsonModal(false)}
      />
    </div>
  );
}
