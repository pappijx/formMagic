import { RadioGroup, RadioGroupItem, Label } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface RadioPreviewProps {
  field: FormField;
}

export function RadioPreview({ field }: RadioPreviewProps) {
  const radioOrientation = field.styling?.orientation || "vertical";
  
  return (
    <RadioGroup disabled className="pointer-events-none">
      <div
        className={
          radioOrientation === "horizontal"
            ? "flex flex-wrap gap-4"
            : "space-y-2"
        }
      >
        {field.options?.map((option, index) => (
          <div
            key={`${field.id}-radio-${index}`}
            className="flex items-center space-x-2"
          >
            <RadioGroupItem
              value={option.value}
              id={`${field.id}-${option.value}-${index}`}
            />
            <Label htmlFor={`${field.id}-${option.value}-${index}`}>
              {option.label}
            </Label>
          </div>
        )) || (
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option1" id={`${field.id}-option1`} />
            <Label htmlFor={`${field.id}-option1`}>Option 1</Label>
          </div>
        )}
      </div>
    </RadioGroup>
  );
}
