import type { FormField } from "@form-magic/form-schema";
import { FieldLabel } from "./FieldLabel";
import { FieldTypeBadge } from "./FieldTypeBadge";
import { FieldDescription } from "./FieldDescription";

interface FieldWrapperProps {
  field: FormField;
  isSelected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
}

export function FieldWrapper({ field, isSelected, onSelect, children }: FieldWrapperProps) {
  return (
    <div
      className={`
        p-4 border rounded-lg cursor-pointer transition-all
        ${isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"}
      `}
      onClick={onSelect}
    >
      <div className="space-y-2">
        {/* Field Label */}
        <div className="flex items-center justify-between">
          <FieldLabel field={field} />
          <div className="flex items-center gap-2">
            <FieldTypeBadge field={field} />
          </div>
        </div>

        {/* Actual Field */}
        {children}

        {/* Field Description */}
        <FieldDescription field={field} />
      </div>
    </div>
  );
}
