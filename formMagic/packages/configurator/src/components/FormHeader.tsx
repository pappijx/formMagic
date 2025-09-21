import React, { useState } from 'react';
import { FormSchema } from '@form-magic/form-schema';
import { Input, Button } from '@form-magic/ui';

interface FormHeaderProps {
  form: FormSchema;
  onFormUpdate: (updates: Partial<FormSchema>) => void;
  onFormSelect: () => void;
  isSelected: boolean;
}

export function FormHeader({ form, onFormUpdate, onFormSelect, isSelected }: FormHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempTitle, setTempTitle] = useState(form.title);
  const [tempName, setTempName] = useState(form.name || '');

  const handleSave = () => {
    onFormUpdate({ 
      title: tempTitle,
      name: tempName || tempTitle.toLowerCase().replace(/[^a-z0-9]/g, '_')
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempTitle(form.title);
    setTempName(form.name || '');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="p-4 border-b bg-white">
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-gray-700">Form Title</label>
            <Input
              value={tempTitle}
              onChange={(e) => setTempTitle(e.target.value)}
              placeholder="Enter form title"
              className="mt-1"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Form Name (ID)</label>
            <Input
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="form_name"
              className="mt-1"
            />
            <p className="text-xs text-gray-500 mt-1">
              Used for form identification and API endpoints
            </p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={handleSave}>Save</Button>
            <Button size="sm" variant="outline" onClick={handleCancel}>Cancel</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`
        p-4 border-b cursor-pointer transition-colors
        ${isSelected ? 'bg-blue-50 border-blue-200' : 'bg-white hover:bg-gray-50'}
      `}
      onClick={onFormSelect}
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{form.title}</h2>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>ID: {form.name || form.id}</span>
            <span>Fields: {form.fields.length}</span>
          </div>
          {form.description && (
            <p className="text-sm text-gray-600 mt-1">{form.description}</p>
          )}
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            setIsEditing(true);
          }}
        >
          ✏️ Edit
        </Button>
      </div>
    </div>
  );
}
