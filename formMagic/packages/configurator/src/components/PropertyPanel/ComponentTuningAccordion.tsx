import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import {
  ContainerSettings,
  FieldOptions,
  OrientationSettings,
} from "./component-tuning";

interface ComponentTuningAccordionProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function ComponentTuningAccordion({ field, onFieldUpdate }: ComponentTuningAccordionProps) {
  // Only show for fields that have component-specific settings
  if (!(["select", "radio", "checkbox"].includes(field.type) || field.type === "container")) {
    return null;
  }

  return (
    <AccordionItem value="component-tuning" className="border rounded-lg last:border-b">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <span className="flex items-center gap-2 text-sm font-medium">
          🔧 Component Tuning
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4">
          <ContainerSettings field={field} onFieldUpdate={onFieldUpdate} />
          
          <FieldOptions field={field} onFieldUpdate={onFieldUpdate} />
          
          <OrientationSettings field={field} onFieldUpdate={onFieldUpdate} />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
