import { Checkbox, Label } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface CheckboxPreviewProps {
  field: FormField;
}

export function CheckboxPreview({ field }: CheckboxPreviewProps) {
  const checkboxOrientation = field.styling?.orientation || "vertical";

  const options =
    field.options && field.options.length > 0
      ? field.options
      : [{ label: "Option 1", value: "option1" }];

  return (
    <div
      className={
        checkboxOrientation === "horizontal"
          ? "flex flex-wrap gap-4"
          : "space-y-2"
      }
    >
      {options.map((option, index) => (
        <div
          key={`${field.id}-checkbox-${index}`}
          className="flex items-center space-x-2"
        >
          <Checkbox
            disabled
            id={`${field.id}-${option.value}-${index}`}
            className="pointer-events-none"
          />
          <Label htmlFor={`${field.id}-${option.value}-${index}`}>
            {option.label}
          </Label>
        </div>
      ))}
    </div>
  );
}
