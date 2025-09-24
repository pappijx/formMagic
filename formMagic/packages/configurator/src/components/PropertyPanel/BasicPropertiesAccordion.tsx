import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Input,
  Label,
  Textarea,
} from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import { FIELD_TYPE_CONFIG } from "../../config/fieldTypeConfig";

interface BasicPropertiesAccordionProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function BasicPropertiesAccordion({ field, onFieldUpdate }: BasicPropertiesAccordionProps) {
  const config = FIELD_TYPE_CONFIG[field.type]?.accordions.basicProperties;
  
  if (!config?.available) return null;

  const { properties } = config;

  return (
    <AccordionItem value="basic" className="border rounded-lg last:border-b">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <span className="flex items-center gap-2 text-sm font-medium">
          ✏️ Basic Properties
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4">
          {properties.includes('label') && (
            <div>
              <Label htmlFor="field-label" className="text-xs font-medium text-gray-600">Label</Label>
              <Input
                id="field-label"
                value={field.label}
                onChange={(e) => onFieldUpdate({ label: e.target.value })}
                placeholder="Enter field label"
                className="mt-1"
              />
            </div>
          )}

          {properties.includes('name') && (
            <div>
              <Label htmlFor="field-name" className="text-xs font-medium text-gray-600">Field Name</Label>
              <Input
                id="field-name"
                value={field.name}
                onChange={(e) => onFieldUpdate({ name: e.target.value })}
                placeholder="fieldName"
                className="mt-1"
              />
              <p className="text-xs text-gray-500 mt-1">
                Used in form data structure
              </p>
            </div>
          )}

          {properties.includes('placeholder') && (
            <div>
              <Label htmlFor="field-placeholder" className="text-xs font-medium text-gray-600">Placeholder</Label>
              <Input
                id="field-placeholder"
                value={field.placeholder || ""}
                onChange={(e) => onFieldUpdate({ placeholder: e.target.value })}
                placeholder="Enter placeholder text"
                className="mt-1"
              />
            </div>
          )}

          {properties.includes('helpText') && (
            <div>
              <Label htmlFor="field-description" className="text-xs font-medium text-gray-600">Help Text</Label>
              <Textarea
                id="field-description"
                value={field.helpText || ""}
                onChange={(e) => onFieldUpdate({ helpText: e.target.value })}
                placeholder="Field description (optional)"
                rows={2}
                className="mt-1"
              />
            </div>
          )}

          {properties.includes('required') && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="field-required"
                checked={field.required || false}
                onChange={(e) => onFieldUpdate({ required: e.target.checked })}
                className="rounded"
              />
              <Label htmlFor="field-required" className="text-xs font-medium text-gray-600">
                Required field
              </Label>
            </div>
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
