import { Label, Switch } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface ContainerSettingsProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function ContainerSettings({ field, onFieldUpdate }: ContainerSettingsProps) {
  // Only show for container fields
  if (field.type !== "container") {
    return null;
  }

  return (
    <div className="flex items-center justify-between">
      <div>
        <Label htmlFor="field-component" className="text-xs font-medium text-gray-600">Make Component</Label>
        <p className="text-xs text-gray-500">Creates nested data structure</p>
      </div>
      <Switch
        id="field-component"
        checked={field.isComponent || false}
        onCheckedChange={(checked) =>
          onFieldUpdate({ isComponent: checked })
        }
      />
    </div>
  );
}
