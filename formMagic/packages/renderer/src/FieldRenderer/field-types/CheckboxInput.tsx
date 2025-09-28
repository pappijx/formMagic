import { Label } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import type { UseFormRegister } from "react-hook-form";

interface CheckboxInputProps {
  field: FormField;
  register: UseFormRegister<any>;
  registerOptions: any;
}

export function CheckboxInput({
  field,
  register,
  registerOptions,
}: CheckboxInputProps) {
  const checkboxOrientation = field.styling?.orientation || "vertical";

  // If options exist, render a checkbox list; otherwise render a single checkbox
  const options =
    field.options && field.options.length > 0 ? field.options : undefined;

  if (!options) {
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

  return (
    <div
      className={
        checkboxOrientation === "horizontal"
          ? "flex flex-wrap gap-4"
          : "space-y-2"
      }
    >
      {options.map((option) => (
        <div key={option.value} className="flex items-center space-x-2">
          <input
            id={`${field.accessKey}-${option.value}`}
            type="checkbox"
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
