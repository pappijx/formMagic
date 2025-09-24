import { Accordion } from "@form-magic/ui";
import type { FormSchema } from "@form-magic/form-schema";
import { FormPropertiesAccordion } from "./FormPropertiesAccordion";
import { FormLayoutAccordion } from "./FormLayoutAccordion";
import { FormStatisticsAccordion } from "./FormStatisticsAccordion";

interface FormSettingsPanelProps {
  form: FormSchema;
  onFormUpdate: (updates: Partial<FormSchema>) => void;
}

export function FormSettingsPanel({ form, onFormUpdate }: FormSettingsPanelProps) {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 bg-white border-b">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <h2 className="text-sm font-semibold text-gray-900">Form Settings</h2>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-4">
          <Accordion type="multiple" defaultValue={["basic"]} className="space-y-2">
            <FormPropertiesAccordion form={form} onFormUpdate={onFormUpdate} />
            
            <FormLayoutAccordion form={form} onFormUpdate={onFormUpdate} />
            
            <FormStatisticsAccordion form={form} />
          </Accordion>
        </div>
      </div>
    </div>
  );
}
