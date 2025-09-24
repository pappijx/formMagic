import React from "react";
import { FormField, FormValues } from "@form-magic/form-schema";
import {
  UseFormRegister,
  FieldErrors,
  UseFormWatch,
  UseFormSetValue,
  UseFormGetValues,
} from "react-hook-form";
import {
  Input,
  Label,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@form-magic/ui";
import { ContainerRenderer } from "./ContainerRenderer";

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
  // Access nested error using dot notation path
  const getNestedError = (errors: any, path: string) => {
    return path.split(".").reduce((current, key) => {
      return current && current[key] ? current[key] : undefined;
    }, errors);
  };

  const fieldError = getNestedError(errors, field.accessKey);
  const fieldValue = watch(field.accessKey);

  // Apply field styling
  const fieldStyle = {
    gridColumn: field.styleAttribute?.columnSpan
      ? `span ${field.styleAttribute.columnSpan}`
      : "span 1",
    ...field.styleAttribute,
  };

  // Container fields have special rendering
  if (field.type === "container") {
    return (
      <ContainerRenderer
        field={field}
        register={register}
        errors={errors}
        watch={watch}
        setValue={setValue}
        getValues={getValues}
        style={fieldStyle}
      />
    );
  }

  return (
    <div className="field-wrapper" style={fieldStyle}>
      {/* Field Label */}
      <Label
        htmlFor={field.accessKey}
        className="block text-sm font-medium mb-1"
      >
        {field.label}
        {field.validation?.required?.value && (
          <span className="text-red-500 ml-1">*</span>
        )}
      </Label>

      {/* Field Input */}
      {renderFieldInput(field, register, fieldValue, setValue)}

      {/* Help Text */}
      {field.helpText && (
        <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>
      )}

      {/* Error Message */}
      {fieldError && (
        <p className="text-xs text-red-500 mt-1">
          {fieldError.message ||
            (field.validation?.required?.value &&
              field.validation.required.message) ||
            `${field.label} is required`}
        </p>
      )}
    </div>
  );
}

function renderFieldInput(
  field: FormField,
  register: UseFormRegister<FormValues>,
  fieldValue: any,
  setValue: UseFormSetValue<FormValues>
) {
  const registerOptions = {
    required: field.validation?.required?.value
      ? field.validation.required.message || `${field.label} is required`
      : false,
    minLength: field.validation?.minLength
      ? {
          value: field.validation.minLength,
          message: `${field.label} must be at least ${field.validation.minLength} characters`,
        }
      : undefined,
    maxLength: field.validation?.maxLength
      ? {
          value: field.validation.maxLength,
          message: `${field.label} must be no more than ${field.validation.maxLength} characters`,
        }
      : undefined,
    min: field.validation?.min
      ? {
          value: field.validation.min,
          message: `${field.label} must be at least ${field.validation.min}`,
        }
      : undefined,
    max: field.validation?.max
      ? {
          value: field.validation.max,
          message: `${field.label} must be no more than ${field.validation.max}`,
        }
      : undefined,
    pattern: field.validation?.pattern
      ? {
          value: new RegExp(field.validation.pattern),
          message: `${field.label} format is invalid`,
        }
      : undefined,
  };

  switch (field.type) {
    case "text":
    case "email":
    case "url":
      return (
        <Input
          id={field.accessKey}
          type={field.type}
          placeholder={field.placeholder}
          {...register(field.accessKey, registerOptions)}
        />
      );

    case "number":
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

    case "textarea":
      return (
        <Textarea
          id={field.accessKey}
          placeholder={field.placeholder}
          {...register(field.accessKey, registerOptions)}
        />
      );

    case "select":
      return (
        <Select
          value={fieldValue || ""}
          onValueChange={(value) => setValue(field.accessKey, value)}
        >
          <SelectTrigger className="w-full">
            <SelectValue
              placeholder={field.placeholder || "Select an option"}
            />
          </SelectTrigger>
          <SelectContent>
            {field.options?.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );

    case "radio":
      const radioOrientation = field.styling?.orientation || "vertical";
      return (
        <div
          className={
            radioOrientation === "horizontal"
              ? "flex flex-wrap gap-4"
              : "space-y-2"
          }
        >
          {field.options?.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <input
                id={`${field.accessKey}-${option.value}`}
                type="radio"
                value={option.value}
                {...register(field.accessKey, registerOptions)}
                className="w-4 h-4 text-blue-600"
              />
              <Label
                htmlFor={`${field.accessKey}-${option.value}`}
                className="text-sm"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </div>
      );

    case "checkbox":
      return (
        <div className="flex items-center space-x-2">
          <input
            id={field.accessKey}
            type="checkbox"
            {...register(field.accessKey, registerOptions)}
            className="w-4 h-4 text-blue-600"
          />
          <Label htmlFor={field.accessKey} className="text-sm">
            {field.label}
          </Label>
        </div>
      );

    default:
      return (
        <Input
          id={field.accessKey}
          type="text"
          placeholder={field.placeholder}
          {...register(field.accessKey, registerOptions)}
        />
      );
  }
}
