import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Input,
  Label,
  Textarea,
} from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface BasicPropertiesAccordionProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function BasicPropertiesAccordion({ field, onFieldUpdate }: BasicPropertiesAccordionProps) {
  return (
    <AccordionItem value="basic" className="border rounded-lg last:border-b">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <span className="flex items-center gap-2 text-sm font-medium">
          ✏️ Basic Properties
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4">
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

          {/* Placeholder for input fields */}
          {[
            "text",
            "email", 
            "password",
            "number",
            "tel",
            "url",
            "textarea",
          ].includes(field.type) && (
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
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
