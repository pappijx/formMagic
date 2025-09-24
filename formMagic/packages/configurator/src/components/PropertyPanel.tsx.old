import React, { useState } from "react";
import {
  Button,
  Input,
  Label,
  Switch,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@form-magic/ui";
import type { FormField, FormSchema } from "@form-magic/form-schema";

interface PropertyPanelProps {
  field: FormField | null;
  form: FormSchema;
  onFieldUpdate: (updates: Partial<FormField>) => void;
  onFormUpdate: (updates: Partial<FormSchema>) => void;
  onFieldDelete: () => void;
}

export function PropertyPanel({
  field,
  form,
  onFieldUpdate,
  onFormUpdate,
  onFieldDelete,
}: PropertyPanelProps) {
  if (!field) {
    return (
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="p-4 bg-white border-b">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <h2 className="text-sm font-semibold text-gray-900">Form Settings</h2>
          </div>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-4">
            <Accordion type="multiple" defaultValue={["basic-info", "layout"]} className="space-y-2">
              {/* Basic Information */}
              <AccordionItem value="basic-info" className="border rounded-lg last:border-b">
                <AccordionTrigger className="px-4 py-3 hover:no-underline">
                  <span className="flex items-center gap-2 text-sm font-medium">
                    📝 Basic Information
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="form-title" className="text-xs font-medium text-gray-600">Form Title</Label>
                      <Input
                        id="form-title"
                        value={form.title}
                        onChange={(e) => onFormUpdate({ title: e.target.value })}
                        placeholder="Enter form title"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="form-name" className="text-xs font-medium text-gray-600">Form Name</Label>
                      <Input
                        id="form-name"
                        value={form.name}
                        onChange={(e) => onFormUpdate({ name: e.target.value })}
                        placeholder="myForm"
                        className="mt-1"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Used for form data structure
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="form-description" className="text-xs font-medium text-gray-600">Description</Label>
                      <Textarea
                        id="form-description"
                        value={form.description || ""}
                        onChange={(e) => onFormUpdate({ description: e.target.value })}
                        placeholder="Form description (optional)"
                        rows={3}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Layout */}
              <AccordionItem value="layout" className="border rounded-lg last:border-b">
                <AccordionTrigger className="px-4 py-3 hover:no-underline">
                  <span className="flex items-center gap-2 text-sm font-medium">
                    📐 Layout
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <div>
                    <Label className="text-xs font-medium text-gray-600">Columns</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {[1, 2, 3].map((cols) => (
                        <Button
                          key={cols}
                          variant={
                            form.settings.styleAttribute?.columns === cols
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          onClick={() => {
                            const updatedSettings = {
                              ...form.settings,
                              styleAttribute: {
                                ...form.settings.styleAttribute,
                                columns: cols as 1 | 2 | 3,
                              },
                            };
                            onFormUpdate({ settings: updatedSettings });
                          }}
                          className="flex flex-col items-center p-2 h-auto"
                        >
                          <div className="text-xs mb-1">
                            {cols}
                          </div>
                          <div className="flex gap-1">
                            {Array.from({ length: cols }).map((_, i) => (
                              <div
                                key={i}
                                className="w-2 h-3 bg-current opacity-50 rounded-sm"
                              />
                            ))}
                          </div>
                        </Button>
                      ))}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Statistics */}
              <AccordionItem value="stats" className="border rounded-lg last:border-b">
                <AccordionTrigger className="px-4 py-3 hover:no-underline">
                  <span className="flex items-center gap-2 text-sm font-medium">
                    📊 Statistics
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Fields:</span>
                      <span className="font-medium">{form.fields.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Form ID:</span>
                      <span className="font-mono text-xs text-gray-500 truncate ml-2">{form.id}</span>
                    </div>
                    {form.createdAt && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Created:</span>
                        <span className="text-xs">{new Date(form.createdAt).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 bg-white border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <h2 className="text-sm font-semibold text-gray-900">Field Settings</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onFieldDelete}
            className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
          >
            🗑️
          </Button>
        </div>
        <div className="mt-2 px-2 py-1 bg-gray-100 rounded text-xs font-mono text-gray-600">
          {field.type}
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-4">
          <Accordion type="multiple" defaultValue={["basic", "component-tuning"]} className="space-y-2">
            {/* Basic Properties */}
            <AccordionItem value="basic" className="border rounded-lg last:border-b">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="flex items-center gap-2 text-sm font-medium">
                  ✏️ Basic Properties
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="field-label" className="text-xs font-medium text-gray-600">Label</Label>
                    <Input
                      id="field-label"
                      value={field.label}
                      onChange={(e) => onFieldUpdate({ label: e.target.value })}
                      placeholder="Enter field label"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="field-name" className="text-xs font-medium text-gray-600">Field Name</Label>
                    <Input
                      id="field-name"
                      value={field.name}
                      onChange={(e) => onFieldUpdate({ name: e.target.value })}
                      placeholder="fieldName"
                      className="mt-1"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Used in form data structure
                    </p>
                  </div>

                  {/* Placeholder for input fields */}
                  {[
                    "text",
                    "email", 
                    "password",
                    "number",
                    "tel",
                    "url",
                    "textarea",
                  ].includes(field.type) && (
                    <div>
                      <Label htmlFor="field-placeholder" className="text-xs font-medium text-gray-600">Placeholder</Label>
                      <Input
                        id="field-placeholder"
                        value={field.placeholder || ""}
                        onChange={(e) => onFieldUpdate({ placeholder: e.target.value })}
                        placeholder="Enter placeholder text"
                        className="mt-1"
                      />
                    </div>
                  )}

                  <div>
                    <Label htmlFor="field-description" className="text-xs font-medium text-gray-600">Help Text</Label>
                    <Textarea
                      id="field-description"
                      value={field.helpText || ""}
                      onChange={(e) => onFieldUpdate({ helpText: e.target.value })}
                      placeholder="Field description (optional)"
                      rows={2}
                      className="mt-1"
                    />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Component Tuning - Only show for fields that have component-specific settings */}
            {(["select", "radio", "checkbox"].includes(field.type) || field.type === "container") && (
              <AccordionItem value="component-tuning" className="border rounded-lg last:border-b">
                <AccordionTrigger className="px-4 py-3 hover:no-underline">
                  <span className="flex items-center gap-2 text-sm font-medium">
                    🔧 Component Tuning
                  </span>
                </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-4">
                  {/* Container Component Toggle */}
                  {field.type === "container" && (
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="field-component" className="text-xs font-medium text-gray-600">Make Component</Label>
                        <p className="text-xs text-gray-500">Creates nested data structure</p>
                      </div>
                      <Switch
                        id="field-component"
                        checked={field.isComponent || false}
                        onCheckedChange={(checked) =>
                          onFieldUpdate({ isComponent: checked })
                        }
                      />
                    </div>
                  )}

                  {/* Options for select/radio/checkbox */}
                  {["select", "radio", "checkbox"].includes(field.type) && (
                    <div>
                      <Label className="text-xs font-medium text-gray-600">Field Options</Label>
                      <div className="space-y-2 mt-2">
                        {field.options?.map((option, index) => (
                          <div key={index} className="flex gap-2">
                            <Input
                              value={option.label}
                              onChange={(e) => {
                                const newOptions = [...(field.options || [])];
                                newOptions[index] = {
                                  ...option,
                                  label: e.target.value,
                                  value: e.target.value.toLowerCase(),
                                };
                                onFieldUpdate({ options: newOptions });
                              }}
                              placeholder="Option label"
                              className="text-sm"
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                const newOptions = field.options?.filter((_, i) => i !== index);
                                onFieldUpdate({ options: newOptions });
                              }}
                              className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                            >
                              ✕
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const newOptions = [
                              ...(field.options || []),
                              { label: "New Option", value: "new_option" },
                            ];
                            onFieldUpdate({ options: newOptions });
                          }}
                          className="w-full text-xs"
                        >
                          + Add Option
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Orientation for radio/checkbox */}
                  {["radio", "checkbox"].includes(field.type) && (
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-gray-600">Orientation</Label>
                      <Select
                        value={field.styling?.orientation || 'vertical'}
                        onValueChange={(value: 'horizontal' | 'vertical') => {
                          const updatedStyling = {
                            ...field.styling,
                            orientation: value,
                          };
                          onFieldUpdate({ styling: updatedStyling });
                        }}
                      >
                        <SelectTrigger className="w-full text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="vertical">Vertical (Stacked)</SelectItem>
                          <SelectItem value="horizontal">Horizontal (Inline)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
            )}

            {/* Validation Rules */}
            <AccordionItem value="validation" className="border rounded-lg last:border-b">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="flex items-center gap-2 text-sm font-medium">
                  🔍 Validation Rules
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-4">
                  {/* Required Field */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs font-medium text-gray-600">Required Field</Label>
                      <Switch
                        checked={field.validation?.required?.value || false}
                        onCheckedChange={(checked) => {
                          const updatedValidation = {
                            ...field.validation,
                            required: checked ? { value: true } : undefined,
                          };
                          onFieldUpdate({ validation: updatedValidation });
                        }}
                      />
                    </div>
                    {field.validation?.required?.value && (
                      <Input
                        placeholder="Custom required message"
                        value={field.validation.required.message || ""}
                        onChange={(e) => {
                          const updatedValidation = {
                            ...field.validation,
                            required: {
                              value: true,
                              message: e.target.value || undefined,
                            },
                          };
                          onFieldUpdate({ validation: updatedValidation });
                        }}
                        className="text-sm"
                      />
                    )}
                  </div>

                  {/* Pattern Validation */}
                  {['text', 'email', 'password', 'url', 'tel'].includes(field.type) && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium text-gray-600">Pattern Validation</Label>
                        <Switch
                          checked={field.validation?.pattern?.value !== undefined}
                          onCheckedChange={(checked) => {
                            const updatedValidation = {
                              ...field.validation,
                              pattern: checked ? { value: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' } : undefined,
                            };
                            onFieldUpdate({ validation: updatedValidation });
                          }}
                        />
                      </div>
                      {field.validation?.pattern?.value !== undefined && (
                        <div className="space-y-2">
                          <Select
                            value={
                              field.validation.pattern.value === '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' ? 'email' :
                              field.validation.pattern.value === '^\\d{10}$' ? 'phone' :
                              field.validation.pattern.value === '^[a-zA-Z0-9]+$' ? 'alphanumeric' :
                              'custom'
                            }
                            onValueChange={(value) => {
                              let pattern: string;
                              switch (value) {
                                case 'email':
                                  pattern = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$';
                                  break;
                                case 'phone':
                                  pattern = '^\\d{10}$';
                                  break;
                                case 'alphanumeric':
                                  pattern = '^[a-zA-Z0-9]+$';
                                  break;
                                case 'custom':
                                  pattern = '';
                                  break;
                                default:
                                  pattern = '';
                              }
                              const updatedValidation = {
                                ...field.validation,
                                pattern: {
                                  value: pattern,
                                  message: field.validation?.pattern?.message,
                                },
                              };
                              onFieldUpdate({ validation: updatedValidation });
                            }}
                          >
                            <SelectTrigger className="w-full text-sm">
                              <SelectValue placeholder="Select pattern type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="email">Email</SelectItem>
                              <SelectItem value="phone">Phone</SelectItem>
                              <SelectItem value="alphanumeric">Alphanumeric</SelectItem>
                              <SelectItem value="custom">Custom Regex</SelectItem>
                            </SelectContent>
                          </Select>

                          {/* Show custom regex input only when "custom" is selected */}
                          {(field.validation.pattern.value === '' || 
                            (field.validation.pattern.value !== '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' &&
                             field.validation.pattern.value !== '^\\d{10}$' &&
                             field.validation.pattern.value !== '^[a-zA-Z0-9]+$')) && (
                            <div className="space-y-2">
                              <Input
                                placeholder="Enter regex pattern"
                                value={field.validation.pattern.value || ""}
                                onChange={(e) => {
                                  const updatedValidation = {
                                    ...field.validation,
                                    pattern: {
                                      value: e.target.value,
                                      message: field.validation?.pattern?.message,
                                    },
                                  };
                                  onFieldUpdate({ validation: updatedValidation });
                                }}
                                className="text-sm flex-1"
                              />
                              <Popover>
                                <PopoverTrigger asChild>
                                  <Button variant="outline" size="sm" className="text-xs">
                                    ℹ️ Regex Help
                                  </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-80">
                                  <div className="space-y-2">
                                    <h4 className="font-medium text-sm">Regex Pattern Examples:</h4>
                                    <ul className="text-xs text-gray-600 space-y-1">
                                      <li>• Enter just the regex pattern (source)</li>
                                      <li>• Example: ^[a-zA-Z]+$</li>
                                      <li>• Don't include: new RegExp('') wrapper or forward slashes //</li>
                                    </ul>
                                    
                                    <div className="border-t pt-2 mt-2">
                                      <p className="text-xs font-medium">Common Patterns:</p>
                                      <ul className="text-xs text-gray-600 space-y-1">
                                        <li>• Letters only: ^[a-zA-Z]+$</li>
                                        <li>• Numbers only: ^[0-9]+$</li>
                                        <li>• Phone: ^\\d{10}$</li>
                                        <li>• Postal code: ^[0-9]{5}$</li>
                                      </ul>
                                    </div>
                                  </div>
                                </PopoverContent>
                              </Popover>
                            </div>
                          )}

                          {/* Pattern validation message */}
                          <Input
                            placeholder="Custom pattern error message"
                            value={field.validation.pattern.message || ""}
                            onChange={(e) => {
                              const updatedValidation = {
                                ...field.validation,
                                pattern: {
                                  value: field.validation?.pattern?.value || '',
                                  message: e.target.value || undefined,
                                },
                              };
                              onFieldUpdate({ validation: updatedValidation });
                            }}
                            className="text-sm"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Min/Max Length Validation for text fields */}
                  {['text', 'email', 'password', 'url', 'tel', 'textarea'].includes(field.type) && (
                    <>
                      {/* Min Length */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs font-medium text-gray-600">Minimum Length</Label>
                          <Switch
                            checked={field.validation?.minLength?.value !== undefined}
                            onCheckedChange={(checked) => {
                              const updatedValidation = {
                                ...field.validation,
                                minLength: checked ? { value: 1 } : undefined,
                              };
                              onFieldUpdate({ validation: updatedValidation });
                            }}
                          />
                        </div>
                        {field.validation?.minLength?.value !== undefined && (
                          <div className="space-y-2">
                            <Input
                              type="number"
                              placeholder="Minimum characters"
                              value={field.validation.minLength.value || ""}
                              onChange={(e) => {
                                const updatedValidation = {
                                  ...field.validation,
                                  minLength: {
                                    value: parseInt(e.target.value) || 1,
                                    message: field.validation?.minLength?.message,
                                  },
                                };
                                onFieldUpdate({ validation: updatedValidation });
                              }}
                              className="text-sm"
                            />
                            <Input
                              placeholder="Custom min length error message"
                              value={field.validation.minLength.message || ""}
                              onChange={(e) => {
                                const updatedValidation = {
                                  ...field.validation,
                                  minLength: {
                                    value: field.validation?.minLength?.value || 1,
                                    message: e.target.value || undefined,
                                  },
                                };
                                onFieldUpdate({ validation: updatedValidation });
                              }}
                              className="text-sm"
                            />
                          </div>
                        )}
                      </div>

                      {/* Max Length */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs font-medium text-gray-600">Maximum Length</Label>
                          <Switch
                            checked={field.validation?.maxLength?.value !== undefined}
                            onCheckedChange={(checked) => {
                              const updatedValidation = {
                                ...field.validation,
                                maxLength: checked ? { value: 100 } : undefined,
                              };
                              onFieldUpdate({ validation: updatedValidation });
                            }}
                          />
                        </div>
                        {field.validation?.maxLength?.value !== undefined && (
                          <div className="space-y-2">
                            <Input
                              type="number"
                              placeholder="Maximum characters"
                              value={field.validation.maxLength.value || ""}
                              onChange={(e) => {
                                const updatedValidation = {
                                  ...field.validation,
                                  maxLength: {
                                    value: parseInt(e.target.value) || 100,
                                    message: field.validation?.maxLength?.message,
                                  },
                                };
                                onFieldUpdate({ validation: updatedValidation });
                              }}
                              className="text-sm"
                            />
                            <Input
                              placeholder="Custom max length error message"
                              value={field.validation.maxLength.message || ""}
                              onChange={(e) => {
                                const updatedValidation = {
                                  ...field.validation,
                                  maxLength: {
                                    value: field.validation?.maxLength?.value || 100,
                                    message: e.target.value || undefined,
                                  },
                                };
                                onFieldUpdate({ validation: updatedValidation });
                              }}
                              className="text-sm"
                            />
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {/* Min/Max Value Validation for number fields */}
                  {field.type === 'number' && (
                    <>
                      {/* Min Value */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs font-medium text-gray-600">Minimum Value</Label>
                          <Switch
                            checked={field.validation?.min?.value !== undefined}
                            onCheckedChange={(checked) => {
                              const updatedValidation = {
                                ...field.validation,
                                min: checked ? { value: 0 } : undefined,
                              };
                              onFieldUpdate({ validation: updatedValidation });
                            }}
                          />
                        </div>
                        {field.validation?.min?.value !== undefined && (
                          <div className="space-y-2">
                            <Input
                              type="number"
                              placeholder="Minimum value"
                              value={field.validation.min.value || ""}
                              onChange={(e) => {
                                const updatedValidation = {
                                  ...field.validation,
                                  min: {
                                    value: parseFloat(e.target.value) || 0,
                                    message: field.validation?.min?.message,
                                  },
                                };
                                onFieldUpdate({ validation: updatedValidation });
                              }}
                              className="text-sm"
                            />
                            <Input
                              placeholder="Custom min value error message"
                              value={field.validation.min.message || ""}
                              onChange={(e) => {
                                const updatedValidation = {
                                  ...field.validation,
                                  min: {
                                    value: field.validation?.min?.value || 0,
                                    message: e.target.value || undefined,
                                  },
                                };
                                onFieldUpdate({ validation: updatedValidation });
                              }}
                              className="text-sm"
                            />
                          </div>
                        )}
                      </div>

                      {/* Max Value */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs font-medium text-gray-600">Maximum Value</Label>
                          <Switch
                            checked={field.validation?.max?.value !== undefined}
                            onCheckedChange={(checked) => {
                              const updatedValidation = {
                                ...field.validation,
                                max: checked ? { value: 100 } : undefined,
                              };
                              onFieldUpdate({ validation: updatedValidation });
                            }}
                          />
                        </div>
                        {field.validation?.max?.value !== undefined && (
                          <div className="space-y-2">
                            <Input
                              type="number"
                              placeholder="Maximum value"
                              value={field.validation.max.value || ""}
                              onChange={(e) => {
                                const updatedValidation = {
                                  ...field.validation,
                                  max: {
                                    value: parseFloat(e.target.value) || 100,
                                    message: field.validation?.max?.message,
                                  },
                                };
                                onFieldUpdate({ validation: updatedValidation });
                              }}
                              className="text-sm"
                            />
                            <Input
                              placeholder="Custom max value error message"
                              value={field.validation.max.message || ""}
                              onChange={(e) => {
                                const updatedValidation = {
                                  ...field.validation,
                                  max: {
                                    value: field.validation?.max?.value || 100,
                                    message: e.target.value || undefined,
                                  },
                                };
                                onFieldUpdate({ validation: updatedValidation });
                              }}
                              className="text-sm"
                            />
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Layout Settings */}
            <AccordionItem value="layout" className="border rounded-lg last:border-b">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="flex items-center gap-2 text-sm font-medium">
                  📐 Layout Settings
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-4">
                  <div>
                    <Label className="text-xs font-medium text-gray-600">Column Span</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {[1, 2, 3].map((span) => (
                        <Button
                          key={span}
                          variant={field.styleAttribute?.columnSpan === span ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            const updatedStyleAttribute = {
                              ...field.styleAttribute,
                              columnSpan: span as 1 | 2 | 3,
                            };
                            onFieldUpdate({ styleAttribute: updatedStyleAttribute });
                          }}
                          className="text-xs h-auto py-2"
                        >
                          {span}
                        </Button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">How many columns this field spans</p>
                  </div>

                  {field.type === "container" && (
                    <div>
                      <Label className="text-xs font-medium text-gray-600">Container Columns</Label>
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {[1, 2, 3].map((cols) => (
                          <Button
                            key={cols}
                            variant={field.styling?.columns === cols ? "default" : "outline"}
                            size="sm"
                            onClick={() => {
                              const updatedStyling = {
                                ...field.styling,
                                columns: cols as 1 | 2 | 3,
                              };
                              onFieldUpdate({ styling: updatedStyling });
                            }}
                            className="text-xs h-auto py-2"
                          >
                            {cols}
                          </Button>
                        ))}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Layout for child fields</p>
                    </div>
                  )}

                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Field Info */}
            <AccordionItem value="info" className="border rounded-lg last:border-b">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="flex items-center gap-2 text-sm font-medium">
                  ℹ️ Field Info
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Access Key:</span>
                    <span className="font-mono text-xs text-gray-500 truncate ml-2">{field.accessKey}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Field ID:</span>
                    <span className="font-mono text-xs text-gray-500 truncate ml-2">{field.id}</span>
                  </div>
                  {field.type === "container" && field.children && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Child Fields:</span>
                      <span className="font-medium">{field.children.length}</span>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
