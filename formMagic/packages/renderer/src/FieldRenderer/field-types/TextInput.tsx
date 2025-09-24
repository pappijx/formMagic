import { Input } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import type { UseFormRegister } from "react-hook-form";

interface TextInputProps {
  field: FormField;
  register: UseFormRegister<any>;
  registerOptions: any;
}

export function TextInput({ field, register, registerOptions }: TextInputProps) {
  return (
    <Input
      id={field.accessKey}
      type={field.type as "text" | "email" | "url" | "password" | "tel"}
      placeholder={field.placeholder}
      {...register(field.accessKey, registerOptions)}
    />
  );
}
