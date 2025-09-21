import React from "react";
import {
  Button,
  Input,
  Label,
  Switch,
  Textarea,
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
      <div className="h-full flex flex-col bg-gray-50">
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
    <div className="h-full flex flex-col bg-gray-50">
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
          <Accordion type="multiple" defaultValue={["basic", "options"]} className="space-y-2">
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

            {/* Field Options */}
            <AccordionItem value="options" className="border rounded-lg last:border-b">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="flex items-center gap-2 text-sm font-medium">
                  ⚙️ Options
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-4">
                  {/* Required Toggle */}
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="field-required" className="text-xs font-medium text-gray-600">Required</Label>
                      <p className="text-xs text-gray-500">Field must be filled</p>
                    </div>
                    <Switch
                      id="field-required"
                      checked={field.required || false}
                      onCheckedChange={(checked) =>
                        onFieldUpdate({ required: checked })
                      }
                    />
                  </div>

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

                  {/* Options for select/radio/checkbox */}
                  {["select", "radio"].includes(field.type) && (
                    <div>
                      <Label className="text-xs font-medium text-gray-600">Options</Label>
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
