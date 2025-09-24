import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@form-magic/ui";
import type { FormSchema } from "@form-magic/form-schema";

interface FormStatisticsAccordionProps {
  form: FormSchema;
}

export function FormStatisticsAccordion({ form }: FormStatisticsAccordionProps) {
  return (
    <AccordionItem value="stats" className="border rounded-lg last:border-b">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <span className="flex items-center gap-2 text-sm font-medium">
          📊 Statistics
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Total Fields:</span>
            <span className="font-medium">{form.fields.length}</span>
          </div>
          {form.fields.some(f => f.validation?.required?.value) && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Required Fields:</span>
              <span className="font-medium">
                {form.fields.filter(f => f.validation?.required?.value).length}
              </span>
            </div>
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
