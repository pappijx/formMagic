import { Input } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import type { UseFormRegister } from "react-hook-form";

interface NumberInputProps {
  field: FormField;
  register: UseFormRegister<any>;
  registerOptions: any;
}

export function NumberInput({ field, register, registerOptions }: NumberInputProps) {
  return (
    <Input
      id={field.accessKey}
      type="number"
      placeholder={field.placeholder}
      {...register(field.accessKey, {
        ...registerOptions,
        valueAsNumber: true,
      })}
    />
  );
}
