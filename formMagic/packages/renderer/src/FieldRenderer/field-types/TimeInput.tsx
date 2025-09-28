import React from "react";
import { Input } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import type { UseFormRegister } from "react-hook-form";

interface TimeInputProps {
  field: FormField;
  register: UseFormRegister<any>;
  registerOptions: any;
}

export function TimeInput({
  field,
  register,
  registerOptions,
}: TimeInputProps) {
  return (
    <Input
      id={field.accessKey}
      type="time"
      placeholder={field.placeholder}
      {...register(field.accessKey, registerOptions)}
    />
  );
}
