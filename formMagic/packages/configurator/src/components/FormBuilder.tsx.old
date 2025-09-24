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
  const [draggedItemType, setDraggedItemType] = useState<
    "new-field" | "existing-field" | null
  >(null);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);

  const {
    currentForm,
    selectedFieldId,
    setSelectedField,
    updateForm,
    addField,
    updateField,
    removeField,
    reorderFields,
    reorderFieldsByPath,
  } = useBuilderStore();

  // Helper function to find field by ID recursively (still needed for container drops)
  const findFieldById = (
    fields: FormField[],
    targetId: string
  ): FormField | null => {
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

  // Save form to localStorage
  const saveToLocalStorage = () => {
    try {
      localStorage.setItem(
        "formMagic_currentForm",
        JSON.stringify(currentForm)
      );
      // You could add a toast notification here
      console.log("✅ Form saved to localStorage");
    } catch (error) {
      console.error("❌ Failed to save form:", error);
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;

    // Set active field for drag overlay and track drag type
    if (active.data.current?.type === "new-field") {
      const fieldType = active.data.current.fieldType as FieldType;
      const fieldInfo = FIELD_TYPES.find((f) => f.type === fieldType);
      if (fieldInfo) {
        setActiveField(fieldInfo);
      }
      setDraggedItemType("new-field");
    } else {
      // Dragging existing field for rearrangement
      setDraggedItemType("existing-field");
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

    // Handle reordering existing fields (ignore container drops)
    if (active.id !== over.id && !over.id.toString().startsWith("container-")) {
      // Find field paths for both active and over fields
      const findFieldPath = (
        fields: FormField[],
        targetId: string,
        currentPath: number[] = []
      ): number[] | null => {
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

      const activePath = findFieldPath(currentForm.fields, active.id as string);
      const overPath = findFieldPath(currentForm.fields, over.id as string);

      if (activePath && overPath) {
        // Check if both fields are at the same level
        if (activePath.length === overPath.length) {
          const parentPath = activePath.slice(0, -1);
          const overParentPath = overPath.slice(0, -1);

          // Check if they have the same parent
          if (JSON.stringify(parentPath) === JSON.stringify(overParentPath)) {
            const fromIndex = activePath[activePath.length - 1];
            const toIndex = overPath[overPath.length - 1];

            if (parentPath.length === 0) {
              // Form-level reordering
              reorderFields(fromIndex, toIndex);
            } else {
              // Container-level reordering
              reorderFieldsByPath(parentPath, fromIndex, toIndex);
            }
          }
        }
      }
    }

    // Clear active field and drag type
    setActiveField(null);
    setDraggedItemType(null);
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
    <div className="w-full h-full bg-gray-50 flex overflow-hidden">
      <DndContext
        collisionDetection={pointerWithin}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        {/* Left Sidebar - Field Palette */}
        <div
          className={`${leftPanelCollapsed ? "w-12" : "w-64"} bg-white border-r flex-shrink-0 flex flex-col transition-all duration-300`}
        >
          <div className="flex items-center justify-between p-2 border-b flex-shrink-0">
            {!leftPanelCollapsed && (
              <span className="text-sm font-medium">🔍 Search Fields</span>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
              className="h-8 w-8 p-0"
            >
              {leftPanelCollapsed ? "→" : "←"}
            </Button>
          </div>
          {!leftPanelCollapsed && (
            <div className="flex-1 overflow-y-auto">
              <FieldPalette />
            </div>
          )}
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
                onClick={() => window.open("/preview", "_blank")}
                title="Preview Form"
              >
                👁️
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowJsonModal(true)}
                title="View JSON"
              >
                📄
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={saveToLocalStorage}
                title="Save to localStorage"
              >
                💾
              </Button>
            </div>
          </div>

          {/* Form Canvas */}
          <div className="flex-1 p-4 overflow-auto">
            <FormCanvas
              form={currentForm}
              selectedFieldId={selectedFieldId}
              onFieldSelect={setSelectedField}
              onFormSelect={() => setSelectedField(null)}
              onFieldDelete={removeField}
              draggedItemType={draggedItemType}
            />
          </div>
        </div>

        {/* Right Sidebar - Property Panel */}
        <div
          className={`${rightPanelCollapsed ? "w-12" : "w-80"} bg-white border-l flex-shrink-0 flex flex-col transition-all duration-300`}
        >
          <div className="flex items-center justify-between p-2 border-b flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setRightPanelCollapsed(!rightPanelCollapsed)}
              className="h-8 w-8 p-0"
            >
              {rightPanelCollapsed ? "←" : "→"}
            </Button>
            {!rightPanelCollapsed && (
              <span className="text-sm font-medium">Properties</span>
            )}
          </div>
          {!rightPanelCollapsed && (
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              <PropertyPanel
                field={selectedField}
                form={currentForm}
                onFieldUpdate={handleFieldUpdate}
                onFormUpdate={updateForm}
                onFieldDelete={handleFieldDelete}
              />
            </div>
          )}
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
