import { useDroppable } from "@dnd-kit/core";
import {
  rectSortingStrategy,
  rectSwappingStrategy,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Card, CardHeader, CardTitle, CardContent } from "@form-magic/ui";
import type { FormSchema } from "@form-magic/form-schema";
import { SortableField } from "./SortableField";

interface FormCanvasProps {
  form: FormSchema;
  selectedFieldId: string | null;
  onFieldSelect: (fieldId: string) => void;
  onFormSelect: () => void;
  onFieldDelete?: (fieldId: string) => void;
  draggedItemType?: 'new-field' | 'existing-field' | null;
}

export function FormCanvas({
  form,
  selectedFieldId,
  onFieldSelect,
  onFormSelect,
  onFieldDelete,
  draggedItemType,
}: FormCanvasProps) {
  const { setNodeRef } = useDroppable({
    id: "form-canvas",
  });

  const isFormSelected = selectedFieldId === null;

  // Generate CSS Grid styles based on form settings
  const getFormGridStyles = (): React.CSSProperties => {
    const columns = form.settings.styleAttribute?.columns || 1;
    const gap = form.settings.styleAttribute?.gap || "1rem";

    return {
      display: "grid",
      gridTemplateColumns: `repeat(${columns}, 1fr)`,
      gridTemplateRows: "auto", // This ensures rows size to content
      gap: gap,
      ...form.settings.styleAttribute, // Apply any additional CSS
    };
  };

  return (
    <Card className="w-fit mx-auto">
      <CardHeader className="flex-shrink-0">
        <CardTitle>{form.title}</CardTitle>
        {form.description && (
          <p className="text-sm text-gray-600">{form.description}</p>
        )}
      </CardHeader>
      <CardContent>
        <div
          ref={setNodeRef}
          className={`
            p-4 border-2 border-dashed rounded-lg cursor-pointer transition-colors min-w-[600px]
            ${isFormSelected ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"}
          `}
          style={getFormGridStyles()}
          onClick={(e) => {
            // Only select form if clicking empty area (not on fields)
            if (e.target === e.currentTarget) {
              onFormSelect();
            }
          }}
        >
          {form.fields.length === 0 ? (
            <div className="col-span-full flex items-center justify-center h-32 text-gray-500">
              <div className="text-center">
                <p>Drag fields from the palette to start building your form</p>
                {isFormSelected && (
                  <p className="text-xs text-blue-600 mt-2">
                    ✏️ Form selected - edit properties in the right panel
                  </p>
                )}
              </div>
            </div>
          ) : (
            <SortableContext
              items={form.fields.map((field) => field.id)}
              strategy={verticalListSortingStrategy}
            >
              {form.fields.map((field) => (
                <SortableField
                  key={field.id}
                  field={field}
                  isSelected={selectedFieldId === field.id}
                  onSelect={() => onFieldSelect(field.id)}
                  onDelete={
                    onFieldDelete ? () => onFieldDelete(field.id) : undefined
                  }
                  onFieldSelect={onFieldSelect}
                  selectedFieldId={selectedFieldId}
                  onFieldDelete={onFieldDelete}
                  draggedItemType={draggedItemType}
                />
              ))}
            </SortableContext>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
