import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { FormField } from "@form-magic/form-schema";
import { SortableField } from "./SortableField";

interface ContainerFieldProps {
  field: FormField;
  isSelected: boolean;
  onSelect: () => void;
  onFieldSelect: (fieldId: string) => void;
  selectedFieldId: string | null;
  onFieldDelete?: (fieldId: string) => void;
}

export function ContainerField({
  field,
  isSelected,
  onSelect,
  onFieldSelect,
  selectedFieldId,
  onFieldDelete,
}: ContainerFieldProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `container-${field.id}`,
  });

  const children = field.children || [];

  return (
    <div
      className={`
        border-2 border-dashed rounded-lg p-4 transition-colors duration-150
        ${isSelected ? "border-blue-500 bg-blue-50" : "border-gray-300"}
        ${isOver ? "border-green-500 bg-green-25" : ""}
      `}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Container Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">📦</span>
          <span className="font-medium">{field.label}</span>
          {field.isComponent && (
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
              Component
            </span>
          )}
        </div>
        {onFieldDelete && (
          <button
            onClick={(e) => {
              console.log('🔴 ContainerField delete clicked for:', field.id);
              e.stopPropagation();
              onFieldDelete(field.id);
            }}
            className="text-red-500 hover:text-red-700 text-sm"
          >
            ✕
          </button>
        )}
      </div>

      {/* Drop Zone for Child Fields */}
      <div
        ref={setNodeRef}
        className={`
          min-h-[120px] p-3 border-2 border-dashed rounded-lg transition-colors duration-150
          ${isOver 
            ? "border-green-400 bg-green-50" 
            : "border-gray-200"
          }
        `}
      >
        {isOver && (
          <div className="text-center py-2 text-green-700 font-medium text-sm bg-green-100 rounded mb-3 border border-green-300">
            ⬇️ Drop to add field
          </div>
        )}
        
        {children.length === 0 && !isOver ? (
          <div className="flex items-center justify-center h-full text-gray-500 text-sm">
            📥 Drop fields here
          </div>
        ) : (
          <div 
            className="gap-4"
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${field.styling?.columns || 1}, 1fr)`,
              gap: field.styling?.gap || '1rem'
            }}
          >
            <SortableContext
              items={children.map((child) => child.id)}
              strategy={verticalListSortingStrategy}
            >
              {children.map((child) => (
                <SortableField
                  key={child.id}
                  field={child}
                  isSelected={selectedFieldId === child.id}
                  onSelect={() => onFieldSelect(child.id)}
                  onDelete={
                    onFieldDelete ? () => onFieldDelete(child.id) : undefined
                  }
                  onFieldSelect={onFieldSelect}
                  selectedFieldId={selectedFieldId}
                  onFieldDelete={onFieldDelete}
                />
              ))}
            </SortableContext>
          </div>
        )}
      </div>

      {field.helpText && (
        <p className="text-xs text-gray-500 mt-2">{field.helpText}</p>
      )}
    </div>
  );
}
