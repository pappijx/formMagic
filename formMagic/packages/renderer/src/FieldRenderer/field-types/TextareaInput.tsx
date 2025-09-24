import { Textarea } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import type { UseFormRegister } from "react-hook-form";

interface TextareaInputProps {
  field: FormField;
  register: UseFormRegister<any>;
  registerOptions: any;
}

export function TextareaInput({ field, register, registerOptions }: TextareaInputProps) {
  return (
    <Textarea
      id={field.accessKey}
      placeholder={field.placeholder}
      {...register(field.accessKey, registerOptions)}
    />
  );
}
