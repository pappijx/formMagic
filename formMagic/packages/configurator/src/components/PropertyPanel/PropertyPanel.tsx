import React from "react";
import { Button, Accordion } from "@form-magic/ui";
import type { FormField, FormSchema } from "@form-magic/form-schema";
import { BasicPropertiesAccordion } from "./BasicPropertiesAccordion";
import { ComponentTuningAccordion } from "./ComponentTuningAccordion";
import { ValidationRulesAccordion } from "./ValidationRulesAccordion";
import { LayoutSettingsAccordion } from "./LayoutSettingsAccordion";
import { FieldInfoAccordion } from "./FieldInfoAccordion";
import { FormSettingsPanel } from "./form-settings";

interface PropertyPanelProps {
  field: FormField | null;
  form: FormSchema;
  onFieldUpdate: (updates: Partial<FormField>) => void;
  onFormUpdate: (updates: Partial<FormSchema>) => void;
  onFieldDelete: () => void;
}

export function PropertyPanel({
  field,
  form,
  onFieldUpdate,
  onFormUpdate,
  onFieldDelete,
}: PropertyPanelProps) {
  if (!field) {
    return <FormSettingsPanel form={form} onFormUpdate={onFormUpdate} />;
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 bg-white border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <h2 className="text-sm font-semibold text-gray-900">
              Field Settings
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onFieldDelete}
            className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
          >
            🗑️
          </Button>
        </div>
        <div className="mt-2 px-2 py-1 bg-gray-100 rounded text-xs font-mono text-gray-600">
          {field.type}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-4">
          <Accordion
            type="multiple"
            defaultValue={["basic"]}
            className="space-y-2"
          >
            <BasicPropertiesAccordion
              field={field}
              onFieldUpdate={onFieldUpdate}
            />

            <ComponentTuningAccordion
              field={field}
              onFieldUpdate={onFieldUpdate}
            />

            <ValidationRulesAccordion
              field={field}
              onFieldUpdate={onFieldUpdate}
            />

            <LayoutSettingsAccordion
              field={field}
              onFieldUpdate={onFieldUpdate}
            />

            <FieldInfoAccordion field={field} />
          </Accordion>
        </div>
      </div>
    </div>
  );
}
