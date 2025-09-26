import React from "react";
import { FormField, FormValues } from "@form-magic/form-schema";
import {
  UseFormRegister,
  FieldErrors,
  UseFormWatch,
  UseFormSetValue,
  UseFormGetValues,
} from "react-hook-form";
import { FieldRenderer } from "./FieldRenderer";

interface ContainerRendererProps {
  field: FormField;
  register: UseFormRegister<FormValues>;
  errors: FieldErrors<FormValues>;
  watch: UseFormWatch<FormValues>;
  setValue: UseFormSetValue<FormValues>;
  getValues: UseFormGetValues<FormValues>;
  style?: React.CSSProperties;
  viewport?: 'desktop' | 'mobile';
}

export function ContainerRenderer({
  field,
  register,
  errors,
  watch,
  setValue,
  getValues,
  style,
  viewport = 'desktop',
}: ContainerRendererProps) {
  const isMobile = viewport === 'mobile';
  const containerColumns = isMobile ? 1 : (field.styling?.columns || 1);
  
  const containerStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${containerColumns}, 1fr)`,
    gridTemplateRows: "auto",
    gap: field.styling?.gap || "1rem",
    ...field.styling,
    ...style, // Apply the incoming style (including columnSpan) last
  };

  return (
    <div className="container-field" style={containerStyle}>
      {/* Container Header */}
      {field.label && (
        <div className="container-header" style={{ gridColumn: "1 / -1" }}>
          <h3 className="text-lg font-semibold mb-2">{field.label}</h3>
          {field.helpText && (
            <p className="text-sm text-gray-600 mb-3">{field.helpText}</p>
          )}
        </div>
      )}

      {/* Render Child Fields */}
      {field.children?.map((childField) => (
        <FieldRenderer
          key={childField.id}
          field={childField}
          register={register}
          errors={errors}
          watch={watch}
          setValue={setValue}
          getValues={getValues}
        />
      ))}

      {/* Empty State */}
      {(!field.children || field.children.length === 0) && (
        <div
          className="text-center py-4 text-gray-500 text-sm"
          style={{ gridColumn: "1 / -1" }}
        >
          No fields in this container
        </div>
      )}
    </div>
  );
}
