import { CardHeader, CardTitle } from "@form-magic/ui";
import type { FormSchema } from "@form-magic/form-schema";

interface FormHeaderProps {
  form: FormSchema;
}

export function FormHeader({ form }: FormHeaderProps) {
  return (
    <CardHeader className="flex-shrink-0">
      <CardTitle>{form.title}</CardTitle>
      {form.description && (
        <p className="text-sm text-gray-600">{form.description}</p>
      )}
    </CardHeader>
  );
}
