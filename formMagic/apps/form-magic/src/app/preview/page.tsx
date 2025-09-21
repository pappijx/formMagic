'use client';

import React from 'react';
import { FormRenderer } from '@form-magic/renderer';
import { FormValues } from '@form-magic/form-schema';
import { useBuilderStore } from '@form-magic/configurator';

export default function PreviewPage() {
  const { currentForm } = useBuilderStore();

  const handleSubmit = (values: FormValues) => {
    console.log('Form submitted with values:', values);
    alert('Form submitted! Check console for values.');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Form Preview</h1>
          <p className="text-gray-600">
            This is how your form will look to end users
          </p>
        </div>

        {/* Form Renderer */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <FormRenderer
            schema={currentForm}
            onSubmit={handleSubmit}
            className="max-w-none"
          />
        </div>

        {/* Back to Builder */}
        <div className="mt-8 text-center">
          <a
            href="/builder"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            ← Back to Builder
          </a>
        </div>
      </div>
    </div>
  );
}
