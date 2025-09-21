import React from 'react';
import { FormField, FormValues } from '@form-magic/form-schema';
import { UseFormRegister, FieldErrors, UseFormWatch, UseFormSetValue, UseFormGetValues } from 'react-hook-form';
import { FieldRenderer } from './FieldRenderer';

interface ContainerRendererProps {
  field: FormField;
  register: UseFormRegister<FormValues>;
  errors: FieldErrors<FormValues>;
  watch: UseFormWatch<FormValues>;
  setValue: UseFormSetValue<FormValues>;
  getValues: UseFormGetValues<FormValues>;
  style?: React.CSSProperties;
}

export function ContainerRenderer({ 
  field, 
  register, 
  errors, 
  watch, 
  setValue, 
  getValues,
  style 
}: ContainerRendererProps) {
  const containerStyle = {
    ...style,
    display: 'grid',
    gridTemplateColumns: `repeat(${field.styling?.columns || 1}, 1fr)`,
    gap: field.styling?.gap || '1rem',
    padding: '1rem',
    border: '1px solid #e5e7eb',
    borderRadius: '0.5rem',
    backgroundColor: '#f9fafb'
  };

  return (
    <div className="container-field" style={containerStyle}>
      {/* Container Header */}
      {field.label && (
        <div className="container-header" style={{ gridColumn: '1 / -1' }}>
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
        <div className="text-center py-4 text-gray-500 text-sm" style={{ gridColumn: '1 / -1' }}>
          No fields in this container
        </div>
      )}
    </div>
  );
}
