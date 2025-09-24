import React from "react";
import type { FormField } from "@form-magic/form-schema";
import { FieldWrapper } from "./components";
import {
  TextPreview,
  TextareaPreview,
  SelectPreview,
  RadioPreview,
  CheckboxPreview,
  DateTimePreview,
} from "./field-previews";

interface FieldRendererProps {
  field: FormField;
  isSelected: boolean;
  onSelect: () => void;
}

export function FieldRenderer({
  field,
  isSelected,
  onSelect,
}: FieldRendererProps) {
  const renderFieldPreview = () => {
    switch (field.type) {
      case "text":
      case "email":
      case "password":
      case "number":
      case "tel":
      case "url":
        return <TextPreview field={field} />;

      case "textarea":
        return <TextareaPreview field={field} />;

      case "select":
        return <SelectPreview field={field} />;

      case "radio":
        return <RadioPreview field={field} />;

      case "checkbox":
        return <CheckboxPreview field={field} />;

      case "date":
      case "time":
      case "file":
        return <DateTimePreview field={field} />;

      default:
        return <DateTimePreview field={field} />;
    }
  };

  return (
    <FieldWrapper field={field} isSelected={isSelected} onSelect={onSelect}>
      {renderFieldPreview()}
    </FieldWrapper>
  );
}
