import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FormField } from '@form-magic/form-schema';
import { Button } from '@form-magic/ui';
import { FieldRenderer } from './FieldRenderer';
import { ContainerField } from './ContainerField';

interface SortableFieldProps {
  field: FormField;
  isSelected: boolean;
  onSelect: () => void;
  onDelete?: () => void;
  onFieldSelect?: (fieldId: string) => void;
  selectedFieldId?: string | null;
  onFieldDelete?: (fieldId: string) => void;
  draggedItemType?: 'new-field' | 'existing-field' | null;
}

export function SortableField({ 
  field, 
  isSelected, 
  onSelect, 
  onDelete,
  onFieldSelect,
  selectedFieldId,
  onFieldDelete,
  draggedItemType
}: SortableFieldProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: field.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // Apply column span styling
  const getFieldStyles = (): React.CSSProperties => {
    const columnSpan = field.styleAttribute?.columnSpan || 1;
    return {
      gridColumn: `span ${columnSpan}`,
      ...field.styleAttribute, // Apply any additional CSS
    };
  };

  return (
    <div
      ref={setNodeRef}
      style={{ ...style, ...getFieldStyles() }}
      className={`
        relative group
        ${isDragging ? 'opacity-50' : ''}
        ${isSelected ? 'ring-2 ring-blue-500 ring-offset-1' : ''}
      `}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Drag Handle */}
      <div
        {...attributes}
        {...listeners}
        className="absolute left-2 top-2 z-10 cursor-grab hover:cursor-grabbing p-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded shadow-sm border"
        title="Drag to reorder"
      >
        <span className="text-gray-500 text-sm">⋮⋮</span>
      </div>

      {/* Delete Button */}
      {onDelete && (
        <div className="absolute right-2 top-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              console.log('🔴 SortableField delete clicked for:', field.id);
              e.stopPropagation();
              onDelete();
            }}
            className="h-6 w-6 p-0 bg-white shadow-sm hover:bg-red-50 hover:text-red-600"
          >
            ✕
          </Button>
        </div>
      )}

      {/* Render Container or Regular Field */}
      {field.type === 'container' ? (
        <ContainerField
          field={field}
          isSelected={isSelected}
          onSelect={onSelect}
          onFieldSelect={onFieldSelect || (() => {})}
          selectedFieldId={selectedFieldId || null}
          onFieldDelete={onFieldDelete}
          draggedItemType={draggedItemType}
        />
      ) : (
        <FieldRenderer
          field={field}
          isSelected={isSelected}
          onSelect={onSelect}
        />
      )}
    </div>
  );
}
