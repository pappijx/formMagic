import { Label } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import type { UseFormRegister } from "react-hook-form";

interface CheckboxInputProps {
  field: FormField;
  register: UseFormRegister<any>;
  registerOptions: any;
}

export function CheckboxInput({ field, register, registerOptions }: CheckboxInputProps) {
  return (
    <div className="flex items-center space-x-2">
      <input
        id={field.accessKey}
        type="checkbox"
        {...register(field.accessKey, registerOptions)}
        className="w-4 h-4 text-blue-600"
      />
      <Label htmlFor={field.accessKey} className="text-sm">
        {field.label}
      </Label>
    </div>
  );
}
