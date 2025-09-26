import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@form-magic/ui";
import type { FormSchema } from "@form-magic/form-schema";
import { adjustFieldColumnSpans } from "@form-magic/form-schema";

interface FormLayoutAccordionProps {
  form: FormSchema;
  onFormUpdate: (updates: Partial<FormSchema>) => void;
}

export function FormLayoutAccordion({ form, onFormUpdate }: FormLayoutAccordionProps) {
  return (
    <AccordionItem value="layout" className="border rounded-lg last:border-b">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <span className="flex items-center gap-2 text-sm font-medium">
          📐 Layout
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4">
          <div>
            <Label className="text-xs font-medium text-gray-600">Form Columns</Label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {[1, 2, 3].map((cols) => (
                <Button
                  key={cols}
                  variant={form.settings.styleAttribute?.columns === cols ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    const updatedSettings = {
                      ...form.settings,
                      styleAttribute: {
                        ...form.settings.styleAttribute,
                        columns: cols as 1 | 2 | 3,
                      },
                    };
                    
                    // Auto-adjust field column spans when form columns change
                    const adjustedFields = adjustFieldColumnSpans(form.fields, cols);
                    
                    onFormUpdate({ 
                      settings: updatedSettings,
                      fields: adjustedFields 
                    });
                  }}
                  className="text-xs h-auto py-2"
                >
                  {cols}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-xs font-medium text-gray-600">Field Gap</Label>
            <Select
              value={String(form.settings.styleAttribute?.gap || '1rem')}
              onValueChange={(value) => {
                const updatedSettings = {
                  ...form.settings,
                  styleAttribute: {
                    ...form.settings.styleAttribute,
                    gap: value,
                  },
                };
                onFormUpdate({ settings: updatedSettings });
              }}
            >
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0.5rem">Small (0.5rem)</SelectItem>
                <SelectItem value="1rem">Medium (1rem)</SelectItem>
                <SelectItem value="1.5rem">Large (1.5rem)</SelectItem>
                <SelectItem value="2rem">Extra Large (2rem)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
