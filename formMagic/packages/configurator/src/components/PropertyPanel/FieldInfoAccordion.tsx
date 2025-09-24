import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface FieldInfoAccordionProps {
  field: FormField;
}

export function FieldInfoAccordion({ field }: FieldInfoAccordionProps) {
  return (
    <AccordionItem value="info" className="border rounded-lg last:border-b">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <span className="flex items-center gap-2 text-sm font-medium">
          ℹ️ Field Info
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Access Key:</span>
            <span className="font-mono text-xs text-gray-500 truncate ml-2">{field.accessKey}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Field ID:</span>
            <span className="font-mono text-xs text-gray-500 truncate ml-2">{field.id}</span>
          </div>
          {field.type === "container" && field.children && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Child Fields:</span>
              <span className="font-medium">{field.children.length}</span>
            </div>
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
