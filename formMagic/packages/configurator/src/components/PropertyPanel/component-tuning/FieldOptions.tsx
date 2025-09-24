import { Button, Input, Label } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface FieldOptionsProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function FieldOptions({ field, onFieldUpdate }: FieldOptionsProps) {
  // Only show for fields with options
  if (!["select", "radio", "checkbox"].includes(field.type)) {
    return null;
  }

  const generateUniqueValue = () => {
    const existingValues = field.options?.map(opt => opt.value) || [];
    let counter = 1;
    let newValue = `new_option_${counter}`;
    
    while (existingValues.includes(newValue)) {
      counter++;
      newValue = `new_option_${counter}`;
    }
    
    return newValue;
  };

  return (
    <div>
      <Label className="text-xs font-medium text-gray-600">Field Options</Label>
      <div className="space-y-2 mt-2">
        {field.options?.map((option, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={option.label}
              onChange={(e) => {
                const newOptions = [...(field.options || [])];
                newOptions[index] = {
                  ...option,
                  label: e.target.value,
                  value: e.target.value.toLowerCase().replace(/\s+/g, '_'),
                };
                onFieldUpdate({ options: newOptions });
              }}
              placeholder="Option label"
              className="text-sm"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                const newOptions = field.options?.filter((_, i) => i !== index);
                onFieldUpdate({ options: newOptions });
              }}
              className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
            >
              ✕
            </Button>
          </div>
        ))}
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            const uniqueValue = generateUniqueValue();
            const newOptions = [
              ...(field.options || []),
              { label: "New Option", value: uniqueValue },
            ];
            onFieldUpdate({ options: newOptions });
          }}
          className="w-full text-xs"
        >
          + Add Option
        </Button>
      </div>
    </div>
  );
}
