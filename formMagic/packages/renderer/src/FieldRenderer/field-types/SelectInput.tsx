import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import type { UseFormSetValue } from "react-hook-form";

interface SelectInputProps {
  field: FormField;
  fieldValue: any;
  setValue: UseFormSetValue<any>;
}

export function SelectInput({ field, fieldValue, setValue }: SelectInputProps) {
  return (
    <Select
      value={fieldValue || ""}
      onValueChange={(value) => setValue(field.accessKey, value)}
    >
      <SelectTrigger className="w-full">
        <SelectValue
          placeholder={field.placeholder || "Select an option"}
        />
      </SelectTrigger>
      <SelectContent>
        {field.options?.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
