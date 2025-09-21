import React from 'react';
import { FormField, FormSchema } from '@form-magic/form-schema';
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent,
  Input,
  Label,
  Textarea,
  Switch,
  Button
} from '@form-magic/ui';

interface PropertyPanelProps {
  field: FormField | null;
  form: FormSchema;
  onFieldUpdate: (updates: Partial<FormField>) => void;
  onFormUpdate: (updates: Partial<FormSchema>) => void;
  onFieldDelete: () => void;
}

export function PropertyPanel({ field, form, onFieldUpdate, onFormUpdate, onFieldDelete }: PropertyPanelProps) {
  // Show form properties when no field is selected
  if (!field) {
    return (
      <div className="h-full flex flex-col">
        <div className="p-4 border-b flex-shrink-0">
          <h2 className="text-lg font-semibold">Form Properties</h2>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <div className="space-y-4">
            {/* Form Title */}
            <div>
              <Label htmlFor="form-title">Form Title</Label>
              <Input
                id="form-title"
                value={form.title}
                onChange={(e) => onFormUpdate({ title: e.target.value })}
                placeholder="Enter form title"
              />
            </div>

            {/* Form Name */}
            <div>
              <Label htmlFor="form-name">Form Name</Label>
              <Input
                id="form-name"
                value={form.name}
                onChange={(e) => onFormUpdate({ name: e.target.value })}
                placeholder="myForm"
              />
              <p className="text-xs text-gray-500 mt-1">
                Used for React Hook Form hierarchy (formName.fieldName)
              </p>
            </div>

            {/* Form Description */}
            <div>
              <Label htmlFor="form-description">Description</Label>
              <Textarea
                id="form-description"
                value={form.description || ''}
                onChange={(e) => onFormUpdate({ description: e.target.value })}
                placeholder="Form description (optional)"
                rows={3}
              />
            </div>

            {/* Form Layout */}
            <div>
              <Label>Form Layout</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {[1, 2, 3].map((cols) => (
                  <Button
                    key={cols}
                    variant={form.settings.styleAttribute?.columns === cols ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      const updatedSettings = {
                        ...form.settings,
                        styleAttribute: {
                          ...form.settings.styleAttribute,
                          columns: cols as 1 | 2 | 3,
                        }
                      };
                      onFormUpdate({ settings: updatedSettings });
                    }}
                    className="flex flex-col items-center p-2"
                  >
                    <div className="text-xs mb-1">{cols} Column{cols > 1 ? 's' : ''}</div>
                    <div className="flex gap-1">
                      {Array.from({ length: cols }).map((_, i) => (
                        <div key={i} className="w-2 h-4 bg-current opacity-50 rounded-sm" />
                      ))}
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {/* Form Stats */}
            <div className="pt-4 border-t">
              <div className="text-sm text-gray-600 space-y-1">
                <div>Fields: {form.fields.length}</div>
                <div>Form ID: {form.id}</div>
                {form.createdAt && (
                  <div>Created: {new Date(form.createdAt).toLocaleDateString()}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show field properties when a field is selected
  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b flex-shrink-0">
        <h2 className="text-lg font-semibold">Field Properties</h2>
      </div>
      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-4">
        {/* Field Label */}
        <div>
          <Label htmlFor="field-label">Label</Label>
          <Input
            id="field-label"
            value={field.label}
            onChange={(e) => onFieldUpdate({ label: e.target.value })}
            placeholder="Enter field label"
          />
        </div>

        {/* Field Name */}
        <div>
          <Label htmlFor="field-name">Field Name</Label>
          <Input
            id="field-name"
            value={field.name}
            onChange={(e) => onFieldUpdate({ name: e.target.value })}
            placeholder="fieldName"
          />
          <p className="text-xs text-gray-500 mt-1">
            User-editable element name for hierarchy
          </p>
        </div>

        {/* Placeholder */}
        {['text', 'email', 'password', 'number', 'tel', 'url', 'textarea'].includes(field.type) && (
          <div>
            <Label htmlFor="field-placeholder">Placeholder</Label>
            <Input
              id="field-placeholder"
              value={field.placeholder || ''}
              onChange={(e) => onFieldUpdate({ placeholder: e.target.value })}
              placeholder="Enter placeholder text"
            />
          </div>
        )}

        {/* Description */}
        <div>
          <Label htmlFor="field-description">Description</Label>
          <Textarea
            id="field-description"
            value={field.helpText || ''}
            onChange={(e) => onFieldUpdate({ helpText: e.target.value })}
            placeholder="Field description (optional)"
            rows={2}
          />
        </div>

        {/* Required Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="field-required">Required</Label>
          <Switch
            id="field-required"
            checked={field.required || false}
            onCheckedChange={(checked) => onFieldUpdate({ required: checked })}
          />
        </div>

        {/* Container Component Toggle */}
        {field.type === 'container' && (
          <div className="flex items-center justify-between">
            <Label htmlFor="field-component">Make Component</Label>
            <Switch
              id="field-component"
              checked={field.isComponent || false}
              onCheckedChange={(checked) => onFieldUpdate({ isComponent: checked })}
            />
            <p className="text-xs text-gray-500 mt-1">
              Creates separate key in form JSON
            </p>
          </div>
        )}

        {/* Column Span */}
        <div>
          <Label>Column Span</Label>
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
                className="text-xs"
              >
                {span} Col{span > 1 ? 's' : ''}
              </Button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            How many columns this field should span
          </p>
        </div>

        {/* Container Layout - only for container fields */}
        {field.type === 'container' && (
          <div>
            <Label>Container Layout</Label>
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
                  className="text-xs"
                >
                  {cols} Col{cols > 1 ? 's' : ''}
                </Button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Number of columns for child fields
            </p>
          </div>
        )}

        {/* Options for select/radio/checkbox */}
        {['select', 'radio'].includes(field.type) && (
          <div>
            <Label>Options</Label>
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={option.label}
                    onChange={(e) => {
                      const newOptions = [...(field.options || [])];
                      newOptions[index] = { ...option, label: e.target.value, value: e.target.value.toLowerCase() };
                      onFieldUpdate({ options: newOptions });
                    }}
                    placeholder="Option label"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      const newOptions = field.options?.filter((_, i) => i !== index);
                      onFieldUpdate({ options: newOptions });
                    }}
                  >
                    ✕
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const newOptions = [...(field.options || []), { label: 'New Option', value: 'new_option' }];
                  onFieldUpdate({ options: newOptions });
                }}
              >
                + Add Option
              </Button>
            </div>
          </div>
        )}

        {/* Delete Field */}
        <div className="pt-4 border-t">
          <Button
            variant="destructive"
            size="sm"
            onClick={onFieldDelete}
            className="w-full"
          >
            Delete Field
          </Button>
        </div>
        </div>
      </div>
    </div>
  );
}
