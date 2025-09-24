import { Button } from "@form-magic/ui";
import { PropertyPanel } from "../PropertyPanel";
import type { FormField, FormSchema } from "@form-magic/form-schema";

interface FormBuilderRightPanelProps {
  rightPanelCollapsed: boolean;
  setRightPanelCollapsed: (collapsed: boolean) => void;
  selectedField: FormField | null;
  currentForm: FormSchema;
  handleFieldUpdate: (updates: Partial<FormField>) => void;
  updateForm: (updates: Partial<FormSchema>) => void;
  handleFieldDelete: () => void;
}

export function FormBuilderRightPanel({ 
  rightPanelCollapsed, 
  setRightPanelCollapsed,
  selectedField,
  currentForm,
  handleFieldUpdate,
  updateForm,
  handleFieldDelete
}: FormBuilderRightPanelProps) {
  return (
    <div
      className={`${rightPanelCollapsed ? "w-12" : "w-80"} bg-white border-l flex-shrink-0 flex flex-col transition-all duration-300`}
    >
      <div className="flex items-center justify-between p-2 border-b flex-shrink-0">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setRightPanelCollapsed(!rightPanelCollapsed)}
          className="h-8 w-8 p-0"
        >
          {rightPanelCollapsed ? "←" : "→"}
        </Button>
        {!rightPanelCollapsed && (
          <span className="text-sm font-medium">Properties</span>
        )}
      </div>
      {!rightPanelCollapsed && (
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <PropertyPanel
            field={selectedField}
            form={currentForm}
            onFieldUpdate={handleFieldUpdate}
            onFormUpdate={updateForm}
            onFieldDelete={handleFieldDelete}
          />
        </div>
      )}
    </div>
  );
}
