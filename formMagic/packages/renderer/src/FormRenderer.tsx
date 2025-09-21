import React from "react";
import { FormSchema, FormValues } from "@form-magic/form-schema";
import { useForm } from "react-hook-form";
import { FieldRenderer } from "./FieldRenderer";
import { Button } from "@form-magic/ui";

interface FormRendererProps {
  schema: FormSchema;
  onSubmit: (values: FormValues) => void;
  defaultValues?: FormValues;
  className?: string;
}

export function FormRenderer({
  schema,
  onSubmit,
  defaultValues = {},
  className = "",
}: FormRendererProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
    getValues,
  } = useForm<FormValues>({
    defaultValues,
  });

  const formStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${schema.settings.styleAttribute?.columns || 1}, 1fr)`,
    gap: schema.settings.styleAttribute?.gap || "1rem",
    padding: schema.settings.styleAttribute?.padding || "1rem",
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`form-renderer ${className}`}
      style={formStyle}
    >
      {/* Form Title */}
      {schema.title && (
        <div className="form-header" style={{ gridColumn: "1 / -1" }}>
          <h1 className="text-2xl font-bold mb-2">{schema.title}</h1>
          {schema.description && (
            <p className="text-gray-600 mb-4">{schema.description}</p>
          )}
        </div>
      )}

      {/* Render Fields */}
      {schema.fields.map((field) => (
        <FieldRenderer
          key={field.id}
          field={field}
          register={register}
          errors={errors}
          watch={watch}
          setValue={setValue}
          getValues={getValues}
        />
      ))}

      {/* Submit Button */}
      <div className="form-actions" style={{ gridColumn: "1 / -1" }}>
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </form>
  );
}
