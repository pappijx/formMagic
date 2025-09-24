import { Button } from "@form-magic/ui";

interface DeleteButtonProps {
  fieldId: string;
  onDelete: () => void;
}

export function DeleteButton({ fieldId, onDelete }: DeleteButtonProps) {
  return (
    <div className="absolute right-2 top-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => {
          console.log('🔴 SortableField delete clicked for:', fieldId);
          e.stopPropagation();
          onDelete();
        }}
        className="h-6 w-6 p-0 bg-white shadow-sm hover:bg-red-50 hover:text-red-600"
      >
        ✕
      </Button>
    </div>
  );
}
