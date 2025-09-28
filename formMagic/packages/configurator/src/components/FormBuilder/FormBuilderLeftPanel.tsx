import { Button } from "@form-magic/ui";
import { FieldPalette } from "../FieldPalette";

interface FormBuilderLeftPanelProps {
  leftPanelCollapsed: boolean;
  setLeftPanelCollapsed: (collapsed: boolean) => void;
}

export function FormBuilderLeftPanel({
  leftPanelCollapsed,
  setLeftPanelCollapsed,
}: FormBuilderLeftPanelProps) {
  return (
    <div
      className={`${leftPanelCollapsed ? "w-12" : "w-64"} bg-white border-r flex-shrink-0 flex flex-col transition-all duration-300`}
    >
      <div className="flex items-center justify-between p-2 border-b flex-shrink-0">
        {!leftPanelCollapsed && (
          <span className="text-sm font-medium">🔍 Search Fields</span>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
          className="h-8 w-8 p-0"
        >
          {leftPanelCollapsed ? "→" : "←"}
        </Button>
      </div>
      {!leftPanelCollapsed && (
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <FieldPalette />
        </div>
      )}
    </div>
  );
}
