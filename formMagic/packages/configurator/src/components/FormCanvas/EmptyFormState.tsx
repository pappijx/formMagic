interface EmptyFormStateProps {
  isFormSelected: boolean;
}

export function EmptyFormState({ isFormSelected }: EmptyFormStateProps) {
  return (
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
  );
}
