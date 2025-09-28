import React from "react";
import { Input } from "@form-magic/ui";
import type { FormField } from "@form-magic/form-schema";
import type { UseFormRegister } from "react-hook-form";

interface FileInputProps {
  field: FormField;
  register: UseFormRegister<any>;
  registerOptions: any;
}

export function FileInput({
  field,
  register,
  registerOptions,
}: FileInputProps) {
  return (
    <Input
      id={field.accessKey}
      type="file"
      placeholder={field.placeholder}
      {...register(field.accessKey, registerOptions)}
    />
  );
}
