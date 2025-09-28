import React from "react";
import { FormField, FormValues } from "@form-magic/form-schema";
import {
  UseFormRegister,
  FieldErrors,
  UseFormWatch,
  UseFormSetValue,
  UseFormGetValues,
} from "react-hook-form";
import { ContainerRenderer } from "../ContainerRenderer";
import { FieldWrapper } from "./components";
import { useViewport } from "../ViewportContext";
import {
  TextInput,
  NumberInput,
  TextareaInput,
  SelectInput,
  RadioInput,
  CheckboxInput,
  DateInput,
  TimeInput,
  FileInput,
} from "./field-types";
import { getRegisterOptions, getNestedError } from "./utils/fieldValidation";

interface FieldRendererProps {
  field: FormField;
  register: UseFormRegister<FormValues>;
  errors: FieldErrors<FormValues>;
  watch: UseFormWatch<FormValues>;
  setValue: UseFormSetValue<FormValues>;
  getValues: UseFormGetValues<FormValues>;
}

export function FieldRenderer({
  field,
  register,
  errors,
  watch,
  setValue,
  getValues,
}: FieldRendererProps) {
  const { viewport } = useViewport();
  const fieldError = getNestedError(errors, field.accessKey);
  const fieldValue = watch(field.accessKey);
  const registerOptions = getRegisterOptions(field);

  // Container fields have special rendering
  if (field.type === "container") {
    const { columnSpan, ...otherStyles } = field.styleAttribute || {};
    const isMobile = viewport === "mobile";

    const fieldStyle = {
      gridColumn: isMobile
        ? "span 1"
        : columnSpan
          ? `span ${columnSpan}`
          : "span 1",
      ...otherStyles,
    };

    return (
      <ContainerRenderer
        field={field}
        register={register}
        errors={errors}
        watch={watch}
        setValue={setValue}
        getValues={getValues}
        style={fieldStyle}
        viewport={viewport}
      />
    );
  }

  const renderFieldInput = () => {
    switch (field.type) {
      case "text":
      case "email":
      case "url":
      case "password":
      case "tel":
        return (
          <TextInput
            field={field}
            register={register}
            registerOptions={registerOptions}
          />
        );

      case "number":
        return (
          <NumberInput
            field={field}
            register={register}
            registerOptions={registerOptions}
          />
        );

      case "textarea":
        return (
          <TextareaInput
            field={field}
            register={register}
            registerOptions={registerOptions}
          />
        );

      case "select":
        return (
          <SelectInput
            field={field}
            fieldValue={fieldValue}
            setValue={setValue}
          />
        );

      case "radio":
        return (
          <RadioInput
            field={field}
            register={register}
            registerOptions={registerOptions}
          />
        );

      case "checkbox":
        return (
          <CheckboxInput
            field={field}
            register={register}
            registerOptions={registerOptions}
          />
        );

      case "date":
        return (
          <DateInput
            field={field}
            register={register}
            registerOptions={registerOptions}
          />
        );

      case "time":
        return (
          <TimeInput
            field={field}
            register={register}
            registerOptions={registerOptions}
          />
        );

      case "file":
        return (
          <FileInput
            field={field}
            register={register}
            registerOptions={registerOptions}
          />
        );

      default:
        return <div>Unsupported field type: {field.type}</div>;
    }
  };

  return (
    <FieldWrapper field={field} fieldError={fieldError}>
      {renderFieldInput()}
    </FieldWrapper>
  );
}
