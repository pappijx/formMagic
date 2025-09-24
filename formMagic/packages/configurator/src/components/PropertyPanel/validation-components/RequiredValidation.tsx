import { Input, Label, Switch } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface RequiredValidationProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function RequiredValidation({ field, onFieldUpdate }: RequiredValidationProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-xs font-medium text-gray-600">Required Field</Label>
        <Switch
          checked={field.validation?.required?.value || false}
          onCheckedChange={(checked) => {
            const updatedValidation = {
              ...field.validation,
              required: checked ? { value: true } : undefined,
            };
            onFieldUpdate({ validation: updatedValidation });
          }}
        />
      </div>
      {field.validation?.required?.value && (
        <Input
          placeholder="Custom required message"
          value={field.validation.required.message || ""}
          onChange={(e) => {
            const updatedValidation = {
              ...field.validation,
              required: {
                value: true,
                message: e.target.value || undefined,
              },
            };
            onFieldUpdate({ validation: updatedValidation });
          }}
          className="text-sm"
        />
      )}
    </div>
  );
}
