import { useDroppable } from "@dnd-kit/core";
import { useState, useEffect } from "react";
import type { FormSchema } from "@form-magic/form-schema";
import { EmptyFormState } from "./EmptyFormState";
import { FormFieldsList } from "./FormFieldsList";
import { getFormGridStyles } from "./utils/formGridStyles";

interface FormGridProps {
  form: FormSchema;
  selectedFieldId: string | null;
  onFieldSelect: (fieldId: string) => void;
  onFormSelect: () => void;
  onFieldDelete?: (fieldId: string) => void;
  draggedItemType?: 'new-field' | 'existing-field' | null;
  viewport?: 'desktop' | 'mobile';
}

export function FormGrid({
  form,
  selectedFieldId,
  onFieldSelect,
  onFormSelect,
  onFieldDelete,
  draggedItemType,
  viewport = 'desktop',
}: FormGridProps) {
  const [, forceUpdate] = useState({});
  const { setNodeRef } = useDroppable({
    id: "form-canvas",
  });

  // Force re-render on window resize for responsive behavior
  useEffect(() => {
    const handleResize = () => forceUpdate({});
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isFormSelected = selectedFieldId === null;

  return (
    <div
      ref={setNodeRef}
      className={`
        p-4 border-2 border-dashed rounded-lg cursor-pointer transition-colors min-w-[600px]
        ${isFormSelected ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"}
      `}
      style={getFormGridStyles(form, viewport)}
      onClick={(e) => {
        // Only select form if clicking empty area (not on fields)
        if (e.target === e.currentTarget) {
          onFormSelect();
        }
      }}
    >
      {form.fields.length === 0 ? (
        <EmptyFormState isFormSelected={isFormSelected} />
      ) : (
        <FormFieldsList
          fields={form.fields}
          selectedFieldId={selectedFieldId}
          onFieldSelect={onFieldSelect}
          onFieldDelete={onFieldDelete}
          draggedItemType={draggedItemType}
          viewport={viewport}
        />
      )}
    </div>
  );
}
