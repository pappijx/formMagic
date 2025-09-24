import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface SelectPreviewProps {
  field: FormField;
}

export function SelectPreview({ field }: SelectPreviewProps) {
  return (
    <Select disabled>
      <SelectTrigger className="w-full pointer-events-none">
        <SelectValue
          placeholder={field.placeholder || "Select an option"}
        />
      </SelectTrigger>
      <SelectContent>
        {field.options?.filter(option => option.value && option.value.trim() !== '').map((option, index) => (
          <SelectItem
            key={`${field.id}-option-${index}`}
            value={option.value}
          >
            {option.label}
          </SelectItem>
        )) || <SelectItem value="option1">Option 1</SelectItem>}
      </SelectContent>
    </Select>
  );
}
