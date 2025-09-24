interface DragHandleProps {
  attributes: any;
  listeners: any;
}

export function DragHandle({ attributes, listeners }: DragHandleProps) {
  return (
    <div
      {...attributes}
      {...listeners}
      className="absolute left-2 top-2 z-10 cursor-grab hover:cursor-grabbing p-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded shadow-sm border"
      title="Drag to reorder"
    >
      <span className="text-gray-500 text-sm">⋮⋮</span>
    </div>
  );
}
