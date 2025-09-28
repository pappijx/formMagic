import { Button, Input, Label } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";

interface FieldOptionsProps {
  field: FormField;
  onFieldUpdate: (updates: Partial<FormField>) => void;
}

export function FieldOptions({ field, onFieldUpdate }: FieldOptionsProps) {
  // Only show for fields with options
  if (!["select", "radio", "checkbox"].includes(field.type)) {
    return null;
  }

  const slugify = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-_]/g, "")
      .replace(/\s+/g, "_");

  const generateUniqueValue = (base: string, excludeIndex?: number) => {
    const existingValues = (field.options || [])
      .filter((_, i) => i !== excludeIndex)
      .map((opt) => opt.value);

    const candidate = base || "option";
    if (!existingValues.includes(candidate)) return candidate;

    let counter = 1;
    let next = `${candidate}_${counter}`;
    while (existingValues.includes(next)) {
      counter++;
      next = `${candidate}_${counter}`;
    }
    return next;
  };

  const getOptionErrors = () => {
    const errors: Record<number, string[]> = {};
    const options = field.options || [];
    const valueCounts: Record<string, number> = {};
    options.forEach((opt) => {
      const key = (opt.value || "").trim();
      valueCounts[key] = (valueCounts[key] || 0) + 1;
    });

    options.forEach((opt, idx) => {
      const errs: string[] = [];
      if (!opt.label || opt.label.trim() === "") errs.push("Label is required");
      if (!opt.value || opt.value.trim() === "") errs.push("Value is required");
      if (opt.value && valueCounts[opt.value.trim()] > 1)
        errs.push("Value must be unique");
      if (errs.length) errors[idx] = errs;
    });

    return errors;
  };

  const optionErrors = getOptionErrors();

  return (
    <div>
      <Label className="text-xs font-medium text-gray-600">Field Options</Label>
      <div className="space-y-2 mt-2">
        {field.options?.map((option, index) => (
          <div key={index} className="space-y-1">
            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  value={option.label}
                  onChange={(e) => {
                    const label = e.target.value;
                    const newOptions = [...(field.options || [])];
                    const current = newOptions[index];
                    let nextValue = current.value;
                    if (!nextValue || nextValue.trim() === "") {
                      nextValue = generateUniqueValue(slugify(label), index);
                    }
                    newOptions[index] = {
                      ...current,
                      label,
                      value: nextValue,
                    };
                    onFieldUpdate({ options: newOptions });
                  }}
                  placeholder="Option label"
                  className="text-sm"
                />
              </div>
              <div className="flex-1">
                <Input
                  value={option.value}
                  onChange={(e) => {
                    const raw = e.target.value;
                    const base = slugify(raw);
                    const unique = generateUniqueValue(base, index);
                    const newOptions = [...(field.options || [])];
                    newOptions[index] = {
                      ...newOptions[index],
                      value: unique,
                    };
                    onFieldUpdate({ options: newOptions });
                  }}
                  placeholder="Option value"
                  className="text-sm"
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  const newOptions = field.options?.filter(
                    (_, i) => i !== index
                  );
                  onFieldUpdate({ options: newOptions });
                }}
                className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
              >
                ✕
              </Button>
            </div>
            {optionErrors[index]?.length ? (
              <div className="text-xs text-red-500">
                {optionErrors[index].join(" · ")}
              </div>
            ) : null}
          </div>
        ))}
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            const uniqueValue = generateUniqueValue("new_option");
            const newOptions = [
              ...(field.options || []),
              { label: "New Option", value: uniqueValue },
            ];
            onFieldUpdate({ options: newOptions });
          }}
          className="w-full text-xs"
        >
          + Add Option
        </Button>
      </div>
    </div>
  );
}
