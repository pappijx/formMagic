import React from "react";
import { Input } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import type { UseFormRegister } from "react-hook-form";

interface DateInputProps {
  field: FormField;
  register: UseFormRegister<any>;
  registerOptions: any;
}

export function DateInput({
  field,
  register,
  registerOptions,
}: DateInputProps) {
  return (
    <Input
      id={field.accessKey}
      type="date"
      placeholder={field.placeholder}
      {...register(field.accessKey, registerOptions)}
    />
  );
}
