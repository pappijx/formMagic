import { Input, Label, Switch } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface ValueValidationProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function ValueValidation({ field, onFieldUpdate }: ValueValidationProps) {
  // Only show for number fields
  if (field.type !== 'number') {
    return null;
  }

  return (
    <>
      {/* Min Value */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-medium text-gray-600">Minimum Value</Label>
          <Switch
            checked={field.validation?.min?.value !== undefined}
            onCheckedChange={(checked) => {
              const updatedValidation = {
                ...field.validation,
                min: checked ? { value: 0 } : undefined,
              };
              onFieldUpdate({ validation: updatedValidation });
            }}
          />
        </div>
        {field.validation?.min?.value !== undefined && (
          <div className="space-y-2">
            <Input
              type="number"
              placeholder="Minimum value"
              value={field.validation.min.value || ""}
              onChange={(e) => {
                const updatedValidation = {
                  ...field.validation,
                  min: {
                    value: parseFloat(e.target.value) || 0,
                    message: field.validation?.min?.message,
                  },
                };
                onFieldUpdate({ validation: updatedValidation });
              }}
              className="text-sm"
            />
            <Input
              placeholder="Custom min value error message"
              value={field.validation.min.message || ""}
              onChange={(e) => {
                const updatedValidation = {
                  ...field.validation,
                  min: {
                    value: field.validation?.min?.value || 0,
                    message: e.target.value || undefined,
                  },
                };
                onFieldUpdate({ validation: updatedValidation });
              }}
              className="text-sm"
            />
          </div>
        )}
      </div>

      {/* Max Value */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-medium text-gray-600">Maximum Value</Label>
          <Switch
            checked={field.validation?.max?.value !== undefined}
            onCheckedChange={(checked) => {
              const updatedValidation = {
                ...field.validation,
                max: checked ? { value: 100 } : undefined,
              };
              onFieldUpdate({ validation: updatedValidation });
            }}
          />
        </div>
        {field.validation?.max?.value !== undefined && (
          <div className="space-y-2">
            <Input
              type="number"
              placeholder="Maximum value"
              value={field.validation.max.value || ""}
              onChange={(e) => {
                const updatedValidation = {
                  ...field.validation,
                  max: {
                    value: parseFloat(e.target.value) || 100,
                    message: field.validation?.max?.message,
                  },
                };
                onFieldUpdate({ validation: updatedValidation });
              }}
              className="text-sm"
            />
            <Input
              placeholder="Custom max value error message"
              value={field.validation.max.message || ""}
              onChange={(e) => {
                const updatedValidation = {
                  ...field.validation,
                  max: {
                    value: field.validation?.max?.value || 100,
                    message: e.target.value || undefined,
                  },
                };
                onFieldUpdate({ validation: updatedValidation });
              }}
              className="text-sm"
            />
          </div>
        )}
      </div>
    </>
  );
}
