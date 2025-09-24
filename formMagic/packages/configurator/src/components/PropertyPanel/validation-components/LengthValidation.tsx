import { Input, Label, Switch } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface LengthValidationProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function LengthValidation({ field, onFieldUpdate }: LengthValidationProps) {
  // Only show for text-based fields
  if (!['text', 'email', 'password', 'url', 'tel', 'textarea'].includes(field.type)) {
    return null;
  }

  return (
    <>
      {/* Min Length */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-medium text-gray-600">Minimum Length</Label>
          <Switch
            checked={field.validation?.minLength?.value !== undefined}
            onCheckedChange={(checked) => {
              const updatedValidation = {
                ...field.validation,
                minLength: checked ? { value: 1 } : undefined,
              };
              onFieldUpdate({ validation: updatedValidation });
            }}
          />
        </div>
        {field.validation?.minLength?.value !== undefined && (
          <div className="space-y-2">
            <Input
              type="number"
              placeholder="Minimum characters"
              value={field.validation.minLength.value || ""}
              onChange={(e) => {
                const updatedValidation = {
                  ...field.validation,
                  minLength: {
                    value: parseInt(e.target.value) || 1,
                    message: field.validation?.minLength?.message,
                  },
                };
                onFieldUpdate({ validation: updatedValidation });
              }}
              className="text-sm"
            />
            <Input
              placeholder="Custom min length error message"
              value={field.validation.minLength.message || ""}
              onChange={(e) => {
                const updatedValidation = {
                  ...field.validation,
                  minLength: {
                    value: field.validation?.minLength?.value || 1,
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

      {/* Max Length */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-medium text-gray-600">Maximum Length</Label>
          <Switch
            checked={field.validation?.maxLength?.value !== undefined}
            onCheckedChange={(checked) => {
              const updatedValidation = {
                ...field.validation,
                maxLength: checked ? { value: 100 } : undefined,
              };
              onFieldUpdate({ validation: updatedValidation });
            }}
          />
        </div>
        {field.validation?.maxLength?.value !== undefined && (
          <div className="space-y-2">
            <Input
              type="number"
              placeholder="Maximum characters"
              value={field.validation.maxLength.value || ""}
              onChange={(e) => {
                const updatedValidation = {
                  ...field.validation,
                  maxLength: {
                    value: parseInt(e.target.value) || 100,
                    message: field.validation?.maxLength?.message,
                  },
                };
                onFieldUpdate({ validation: updatedValidation });
              }}
              className="text-sm"
            />
            <Input
              placeholder="Custom max length error message"
              value={field.validation.maxLength.message || ""}
              onChange={(e) => {
                const updatedValidation = {
                  ...field.validation,
                  maxLength: {
                    value: field.validation?.maxLength?.value || 100,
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
