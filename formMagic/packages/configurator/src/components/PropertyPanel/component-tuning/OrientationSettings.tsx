import {
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface OrientationSettingsProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function OrientationSettings({ field, onFieldUpdate }: OrientationSettingsProps) {
  // Only show for radio/checkbox fields
  if (!["radio", "checkbox"].includes(field.type)) {
    return null;
  }

  return (
    <div className="space-y-2">
      <Label className="text-xs font-medium text-gray-600">Orientation</Label>
      <Select
        value={field.styling?.orientation || 'vertical'}
        onValueChange={(value: 'horizontal' | 'vertical') => {
          const updatedStyling = {
            ...field.styling,
            orientation: value,
          };
          onFieldUpdate({ styling: updatedStyling });
        }}
      >
        <SelectTrigger className="w-full text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="vertical">Vertical (Stacked)</SelectItem>
          <SelectItem value="horizontal">Horizontal (Inline)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
