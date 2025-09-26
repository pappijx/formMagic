import { Button } from "@form-magic/ui";
import type { FormSchema } from "@form-magic/form-schema";
import { ViewportToggle } from "../ViewportToggle";

interface FormBuilderHeaderProps {
  currentForm: FormSchema;
  setShowJsonModal: (show: boolean) => void;
  saveToLocalStorage: () => void;
  resetForm: () => void;
  viewport: 'desktop' | 'mobile';
  onViewportChange: (viewport: 'desktop' | 'mobile') => void;
}

export function FormBuilderHeader({ 
  currentForm, 
  setShowJsonModal, 
  saveToLocalStorage,
  resetForm,
  viewport,
  onViewportChange
}: FormBuilderHeaderProps) {
  return (
    <div className="bg-white border-b px-4 py-2 flex items-center justify-between flex-shrink-0">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold">Form Builder</h1>
        <span className="text-sm text-gray-500">
          {currentForm.fields.length} fields
        </span>
      </div>
      
      <div className="flex items-center gap-4">
        <ViewportToggle viewport={viewport} onViewportChange={onViewportChange} />
        
        <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={resetForm}
          title="Reset Form"
        >
          🔄
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open("/preview", "_blank")}
          title="Preview Form"
        >
          👁️
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowJsonModal(true)}
          title="View JSON"
        >
          📄
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={saveToLocalStorage}
          title="Save to localStorage"
        >
          💾
        </Button>
        </div>
      </div>
    </div>
  );
}
