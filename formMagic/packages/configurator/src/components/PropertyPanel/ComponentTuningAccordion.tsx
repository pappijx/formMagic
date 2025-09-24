import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import { FIELD_TYPE_CONFIG } from "../../config/fieldTypeConfig";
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
  const config = FIELD_TYPE_CONFIG[field.type]?.accordions.componentTuning;
  
  if (!config?.available) return null;

  const { properties } = config;

  return (
    <AccordionItem value="component-tuning" className="border rounded-lg last:border-b">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <span className="flex items-center gap-2 text-sm font-medium">
          🔧 Component Tuning
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4">
          {properties.includes('containerSettings') && (
            <ContainerSettings field={field} onFieldUpdate={onFieldUpdate} />
          )}
          
          {properties.includes('fieldOptions') && (
            <FieldOptions field={field} onFieldUpdate={onFieldUpdate} />
          )}
          
          {properties.includes('orientation') && (
            <OrientationSettings field={field} onFieldUpdate={onFieldUpdate} />
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
