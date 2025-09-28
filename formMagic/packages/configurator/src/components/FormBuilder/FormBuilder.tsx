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
import { useBuilderStore } from "../../stores/builderStore";
import { FormCanvas } from "../FormCanvas";
import { JsonPreviewModal } from "../JsonPreviewModal";
import { Button } from "@form-magic/ui";
import type { FieldType, FormField } from "@form-magic/form-schema";
import { createNewField } from "@form-magic/form-schema";
import { FormBuilderHeader } from "./FormBuilderHeader";
import { FormBuilderLeftPanel } from "./FormBuilderLeftPanel";
import { FormBuilderRightPanel } from "./FormBuilderRightPanel";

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
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [activeField, setActiveField] = useState<{
    type: FieldType;
    label: string;
    icon: string;
  } | null>(null);
  const [draggedItemType, setDraggedItemType] = useState<
    "new-field" | "existing-field" | null
  >(null);
  const [draggedField, setDraggedField] = useState<FormField | null>(null);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);

  const {
    currentForm,
    selectedFieldId,
    setSelectedField,
    updateForm,
    resetForm,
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
      const draggedFieldData = findFieldById(
        currentForm.fields,
        active.id.toString()
      );
      setDraggedField(draggedFieldData);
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

      // Regular drop to form root
      if (over.id === "form-canvas") {
        addField(fieldType);
        // Get the newly added field to select it
        const updatedForm = useBuilderStore.getState().currentForm;
        const newField = updatedForm.fields[updatedForm.fields.length - 1];
        setSelectedField(newField.id);
      }
    } else {
      // Handle reordering existing fields
      const activeId = active.id.toString();
      const overId = over.id.toString();

      if (activeId !== overId) {
        // Check if we have path information for nested reordering
        const activePath = active.data.current?.path as number[] | undefined;
        const overPath = over.data.current?.path as number[] | undefined;

        if (
          activePath &&
          overPath &&
          activePath.length > 0 &&
          overPath.length > 0
        ) {
          // Both items are in containers, use path-based reordering
          const activeParentPath = activePath.slice(0, -1);
          const overParentPath = overPath.slice(0, -1);

          // Check if they're in the same container
          if (
            JSON.stringify(activeParentPath) === JSON.stringify(overParentPath)
          ) {
            const parentPath = activeParentPath;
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
    setDraggedField(null);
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
        <FormBuilderLeftPanel
          leftPanelCollapsed={leftPanelCollapsed}
          setLeftPanelCollapsed={setLeftPanelCollapsed}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <FormBuilderHeader
            currentForm={currentForm}
            setShowJsonModal={setShowJsonModal}
            saveToLocalStorage={saveToLocalStorage}
            resetForm={resetForm}
            viewport={viewport}
            onViewportChange={setViewport}
          />

          <div className="flex-1 p-4 overflow-auto">
            <FormCanvas
              form={currentForm}
              selectedFieldId={selectedFieldId}
              onFieldSelect={setSelectedField}
              onFormSelect={() => setSelectedField(null)}
              onFieldDelete={removeField}
              draggedItemType={draggedItemType}
              viewport={viewport}
            />
          </div>
        </div>

        <FormBuilderRightPanel
          rightPanelCollapsed={rightPanelCollapsed}
          setRightPanelCollapsed={setRightPanelCollapsed}
          selectedField={selectedField}
          currentForm={currentForm}
          handleFieldUpdate={handleFieldUpdate}
          updateForm={updateForm}
          handleFieldDelete={handleFieldDelete}
        />

        <DragOverlay>
          {draggedField && draggedItemType === "existing-field" ? (
            <div className="bg-white border border-blue-500 rounded-lg p-3 shadow-lg opacity-90">
              <div className="flex items-center space-x-2">
                <span className="text-lg">
                  {FIELD_TYPES.find((f) => f.type === draggedField.type)
                    ?.icon || "📄"}
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {draggedField.label ||
                    draggedField.name ||
                    FIELD_TYPES.find((f) => f.type === draggedField.type)
                      ?.label}
                </span>
              </div>
            </div>
          ) : activeField ? (
            <div className="bg-white border border-blue-500 rounded-lg p-3 shadow-lg opacity-90">
              <div className="flex items-center space-x-2">
                <span className="text-lg">{activeField.icon}</span>
                <span className="text-sm font-medium text-gray-900">
                  {activeField.label}
                </span>
              </div>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <JsonPreviewModal
        form={currentForm}
        isOpen={showJsonModal}
        onClose={() => setShowJsonModal(false)}
      />
    </div>
  );
}
