import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Input,
  Label,
} from "@form-magic/ui";
import type { FormField, FormSchema } from "@form-magic/form-schema";
import { FIELD_TYPE_CONFIG } from "../../config/fieldTypeConfig";

interface LayoutSettingsAccordionProps {
  field: FormField;
  form: FormSchema;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function LayoutSettingsAccordion({ field, form, onFieldUpdate }: LayoutSettingsAccordionProps) {
  const config = FIELD_TYPE_CONFIG[field.type]?.accordions.layoutSettings;
  
  if (!config?.available) return null;

  const { properties } = config;
  
  // Get max columns from form settings
  const maxColumns = form.settings.styleAttribute?.columns || 1;
  const availableColumnSpans = Array.from({ length: maxColumns }, (_, i) => i + 1);

  return (
    <AccordionItem value="layout" className="border rounded-lg last:border-b">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <span className="flex items-center gap-2 text-sm font-medium">
          📐 Layout Settings
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4">
          {properties.includes('columnSpan') && (
            <div>
              <Label className="text-xs font-medium text-gray-600">Column Span</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {availableColumnSpans.map((span) => (
                  <Button
                    key={span}
                    variant={field.styleAttribute?.columnSpan === span ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      const updatedStyleAttribute = {
                        ...field.styleAttribute,
                        columnSpan: span as 1 | 2 | 3,
                      };
                      onFieldUpdate({ styleAttribute: updatedStyleAttribute });
                    }}
                    className="text-xs h-auto py-2"
                  >
                    {span}
                  </Button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-1">How many columns this field spans</p>
            </div>
          )}

          {properties.includes('containerColumns') && (
            <div>
              <Label className="text-xs font-medium text-gray-600">Container Columns</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {[1, 2, 3].map((cols) => (
                  <Button
                    key={cols}
                    variant={field.styling?.columns === cols ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      const updatedStyling = {
                        ...field.styling,
                        columns: cols as 1 | 2 | 3,
                      };
                      onFieldUpdate({ styling: updatedStyling });
                    }}
                    className="text-xs h-auto py-2"
                  >
                    {cols}
                  </Button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-1">Layout for child fields</p>
            </div>
          )}

          {properties.includes('fieldGap') && (
            <div>
              <Label htmlFor="field-gap" className="text-xs font-medium text-gray-600">Field Gap</Label>
              <Input
                id="field-gap"
                value={field.styling?.gap || "1rem"}
                onChange={(e) => {
                  const updatedStyling = {
                    ...field.styling,
                    gap: e.target.value,
                  };
                  onFieldUpdate({ styling: updatedStyling });
                }}
                placeholder="1rem"
                className="mt-1"
              />
              <p className="text-xs text-gray-500 mt-1">Spacing between child fields</p>
            </div>
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
