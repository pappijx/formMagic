import { Label } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import type { UseFormRegister } from "react-hook-form";

interface RadioInputProps {
  field: FormField;
  register: UseFormRegister<any>;
  registerOptions: any;
}

export function RadioInput({ field, register, registerOptions }: RadioInputProps) {
  const radioOrientation = field.styling?.orientation || "vertical";
  
  return (
    <div
      className={
        radioOrientation === "horizontal"
          ? "flex flex-wrap gap-4"
          : "space-y-2"
      }
    >
      {field.options?.map((option) => (
        <div key={option.value} className="flex items-center space-x-2">
          <input
            id={`${field.accessKey}-${option.value}`}
            type="radio"
            value={option.value}
            {...register(field.accessKey, registerOptions)}
            className="w-4 h-4 text-blue-600"
          />
          <Label
            htmlFor={`${field.accessKey}-${option.value}`}
            className="text-sm"
          >
            {option.label}
          </Label>
        </div>
      ))}
    </div>
  );
}
