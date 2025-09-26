import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@form-magic/ui";
import type { FormSchema } from "@form-magic/form-schema";

interface FormPropertiesAccordionProps {
  form: FormSchema;
  onFormUpdate: (updates: Partial<FormSchema>) => void;
}

export function FormPropertiesAccordion({ form, onFormUpdate }: FormPropertiesAccordionProps) {
  return (
    <AccordionItem value="basic" className="border rounded-lg last:border-b">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <span className="flex items-center gap-2 text-sm font-medium">
          📝 Form Properties
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4">
          <div>
            <Label htmlFor="form-name" className="text-xs font-medium text-gray-600">Form Name</Label>
            <Input
              id="form-name"
              value={form.name}
              onChange={(e) => onFormUpdate({ name: e.target.value })}
              placeholder="Enter form name"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="form-title" className="text-xs font-medium text-gray-600">Form Title</Label>
            <Input
              id="form-title"
              value={form.title}
              onChange={(e) => onFormUpdate({ title: e.target.value })}
              placeholder="Enter form title"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="form-description" className="text-xs font-medium text-gray-600">Description</Label>
            <Textarea
              id="form-description"
              value={form.description || ""}
              onChange={(e) => onFormUpdate({ description: e.target.value })}
              placeholder="Form description (optional)"
              rows={3}
              className="mt-1"
            />
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
