import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { FormField } from '@form-magic/form-schema';
import { DragHandle, DeleteButton, FieldContainer } from './components';
import { getFieldStyles } from './utils/fieldStyles';

interface SortableFieldProps {
  field: FormField;
  isSelected: boolean;
  onSelect: () => void;
  onDelete?: () => void;
  onFieldSelect?: (fieldId: string) => void;
  selectedFieldId?: string | null;
  onFieldDelete?: (fieldId: string) => void;
  draggedItemType?: 'new-field' | 'existing-field' | null;
  viewport?: 'desktop' | 'mobile';
}

export function SortableField({ 
  field, 
  isSelected, 
  onSelect, 
  onDelete,
  onFieldSelect,
  selectedFieldId,
  onFieldDelete,
  draggedItemType,
  viewport = 'desktop'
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
    data: {
      path: field.path,
      type: 'existing-field',
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={{ ...style, ...getFieldStyles(field, viewport) }}
      className={`
        relative group
        ${isDragging ? 'opacity-0' : ''}
        ${isSelected ? 'ring-2 ring-blue-500 ring-offset-1' : ''}
      `}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <DragHandle attributes={attributes} listeners={listeners} />
      
      {onDelete && (
        <DeleteButton fieldId={field.id} onDelete={onDelete} />
      )}

      <FieldContainer
        field={field}
        isSelected={isSelected}
        onSelect={onSelect}
        onFieldSelect={onFieldSelect}
        selectedFieldId={selectedFieldId}
        onFieldDelete={onFieldDelete}
        draggedItemType={draggedItemType}
      />
    </div>
  );
}
