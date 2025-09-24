import {
  Button,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface PatternValidationProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function PatternValidation({ field, onFieldUpdate }: PatternValidationProps) {
  // Only show for text-based fields
  if (!['text', 'email', 'password', 'url', 'tel'].includes(field.type)) {
    return null;
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-xs font-medium text-gray-600">Pattern Validation</Label>
        <Switch
          checked={field.validation?.pattern?.value !== undefined}
          onCheckedChange={(checked) => {
            const updatedValidation = {
              ...field.validation,
              pattern: checked ? { value: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' } : undefined,
            };
            onFieldUpdate({ validation: updatedValidation });
          }}
        />
      </div>
      {field.validation?.pattern?.value !== undefined && (
        <div className="space-y-2">
          <Select
            value={
              field.validation.pattern.value === '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' ? 'email' :
              field.validation.pattern.value === '^\\d{10}$' ? 'phone' :
              field.validation.pattern.value === '^[a-zA-Z0-9]+$' ? 'alphanumeric' :
              'custom'
            }
            onValueChange={(value) => {
              let pattern: string;
              switch (value) {
                case 'email':
                  pattern = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$';
                  break;
                case 'phone':
                  pattern = '^\\d{10}$';
                  break;
                case 'alphanumeric':
                  pattern = '^[a-zA-Z0-9]+$';
                  break;
                case 'custom':
                  pattern = '';
                  break;
                default:
                  pattern = '';
              }
              const updatedValidation = {
                ...field.validation,
                pattern: {
                  value: pattern,
                  message: field.validation?.pattern?.message,
                },
              };
              onFieldUpdate({ validation: updatedValidation });
            }}
          >
            <SelectTrigger className="w-full text-sm">
              <SelectValue placeholder="Select pattern type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="phone">Phone</SelectItem>
              <SelectItem value="alphanumeric">Alphanumeric</SelectItem>
              <SelectItem value="custom">Custom Regex</SelectItem>
            </SelectContent>
          </Select>

          {/* Show custom regex input only when "custom" is selected */}
          {(field.validation.pattern.value === '' || 
            (field.validation.pattern.value !== '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' &&
             field.validation.pattern.value !== '^\\d{10}$' &&
             field.validation.pattern.value !== '^[a-zA-Z0-9]+$')) && (
            <div className="space-y-2">
              <Input
                placeholder="Enter regex pattern"
                value={
                  typeof field.validation.pattern.value === 'string' 
                    ? field.validation.pattern.value 
                    : field.validation.pattern.value?.source || ""
                }
                onChange={(e) => {
                  const updatedValidation = {
                    ...field.validation,
                    pattern: {
                      value: e.target.value,
                      message: field.validation?.pattern?.message,
                    },
                  };
                  onFieldUpdate({ validation: updatedValidation });
                }}
                className="text-sm flex-1"
              />
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="text-xs">
                    ℹ️ Regex Help
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Regex Pattern Examples:</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• Enter just the regex pattern (source)</li>
                      <li>• Example: ^[a-zA-Z]+$</li>
                      <li>• Don't include: new RegExp('') wrapper or forward slashes //</li>
                    </ul>
                    
                    <div className="border-t pt-2 mt-2">
                      <p className="text-xs font-medium">Common Patterns:</p>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li>• Letters only: ^[a-zA-Z]+$</li>
                        <li>• Numbers only: ^[0-9]+$</li>
                        <li>• Phone: ^\\d{10}$</li>
                        <li>• Postal code: ^[0-9]{5}$</li>
                      </ul>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          )}

          {/* Pattern validation message */}
          <Input
            placeholder="Custom pattern error message"
            value={field.validation.pattern.message || ""}
            onChange={(e) => {
              const updatedValidation = {
                ...field.validation,
                pattern: {
                  value: field.validation?.pattern?.value || '',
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
  );
}
