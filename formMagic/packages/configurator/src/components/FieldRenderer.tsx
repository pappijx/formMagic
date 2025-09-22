import React from "react";
import { FormField } from "@form-magic/form-schema";
import {
  Input,
  Textarea,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  RadioGroup,
  RadioGroupItem,
  Checkbox,
} from "@form-magic/ui";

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
  const renderField = () => {
    switch (field.type) {
      case "text":
      case "email":
      case "password":
      case "number":
      case "tel":
      case "url":
        return (
          <Input
            type={field.type}
            placeholder={field.placeholder}
            disabled
            className="pointer-events-none"
          />
        );

      case "textarea":
        return (
          <Textarea
            placeholder={field.placeholder}
            disabled
            className="pointer-events-none"
            rows={3}
          />
        );

      case "select":
        return (
          <Select disabled>
            <SelectTrigger className="w-full pointer-events-none">
              <SelectValue
                placeholder={field.placeholder || "Select an option"}
              />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option, index) => (
                <SelectItem
                  key={`${field.id}-option-${index}`}
                  value={option.value}
                >
                  {option.label}
                </SelectItem>
              )) || <SelectItem value="option1">Option 1</SelectItem>}
            </SelectContent>
          </Select>
        );

      case "radio":
        const radioOrientation = field.styling?.orientation || "vertical";
        return (
          <RadioGroup disabled className="pointer-events-none">
            <div
              className={
                radioOrientation === "horizontal"
                  ? "flex flex-wrap gap-4"
                  : "space-y-2"
              }
            >
              {field.options?.map((option, index) => (
                <div
                  key={`${field.id}-radio-${index}`}
                  className="flex items-center space-x-2"
                >
                  <RadioGroupItem
                    value={option.value}
                    id={`${field.id}-${option.value}-${index}`}
                  />
                  <Label htmlFor={`${field.id}-${option.value}-${index}`}>
                    {option.label}
                  </Label>
                </div>
              )) || (
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option1" id={`${field.id}-option1`} />
                  <Label htmlFor={`${field.id}-option1`}>Option 1</Label>
                </div>
              )}
            </div>
          </RadioGroup>
        );

      case "checkbox":
        return (
          <div className="flex items-center space-x-2">
            <Checkbox disabled className="pointer-events-none" />
            <Label>{field.label}</Label>
          </div>
        );

      case "date":
        return <Input type="date" disabled className="pointer-events-none" />;

      case "time":
        return <Input type="time" disabled className="pointer-events-none" />;

      case "file":
        return <Input type="file" disabled className="pointer-events-none" />;

      default:
        return (
          <Input
            placeholder={field.placeholder}
            disabled
            className="pointer-events-none"
          />
        );
    }
  };

  return (
    <div
      className={`
        p-4 border rounded-lg cursor-pointer transition-all
        ${isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"}
      `}
      onClick={onSelect}
    >
      <div className="space-y-2">
        {/* Field Label */}
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">
            {field.label}
            {field.validation?.required?.value && (
              <span className="text-red-500 ml-1">*</span>
            )}
          </Label>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 capitalize bg-gray-100 px-2 py-1 rounded">
              {field.type}
            </span>
          </div>
        </div>

        {/* Actual Field */}
        {renderField()}

        {/* Field Description */}
        {field.description && (
          <p className="text-xs text-gray-500 mt-1">{field.description}</p>
        )}
      </div>
    </div>
  );
}
