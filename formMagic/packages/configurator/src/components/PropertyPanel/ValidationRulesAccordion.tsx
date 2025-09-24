import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import { FIELD_TYPE_CONFIG } from "../../config/fieldTypeConfig";
import {
  RequiredValidation,
  PatternValidation,
  LengthValidation,
  ValueValidation,
} from "./validation-components";

interface ValidationRulesAccordionProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function ValidationRulesAccordion({ field, onFieldUpdate }: ValidationRulesAccordionProps) {
  const config = FIELD_TYPE_CONFIG[field.type]?.accordions.validationRules;
  
  if (!config?.available) return null;

  const { properties } = config;

  return (
    <AccordionItem value="validation" className="border rounded-lg last:border-b">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <span className="flex items-center gap-2 text-sm font-medium">
          🔍 Validation Rules
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4">
          {properties.includes('required') && (
            <RequiredValidation field={field} onFieldUpdate={onFieldUpdate} />
          )}
          
          {properties.includes('pattern') && (
            <PatternValidation field={field} onFieldUpdate={onFieldUpdate} />
          )}
          
          {(properties.includes('minLength') || properties.includes('maxLength')) && (
            <LengthValidation field={field} onFieldUpdate={onFieldUpdate} />
          )}
          
          {(properties.includes('min') || properties.includes('max')) && (
            <ValueValidation field={field} onFieldUpdate={onFieldUpdate} />
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
