import React, { useState } from 'react';
import { FormSchema } from '@form-magic/form-schema';
import { Button } from '@form-magic/ui';
import { CollapsibleJsonViewer } from './CollapsibleJsonViewer';

interface JsonPreviewModalProps {
  form: FormSchema;
  isOpen: boolean;
  onClose: () => void;
}

export function JsonPreviewModal({ form, isOpen, onClose }: JsonPreviewModalProps) {
  const [viewMode, setViewMode] = useState<'tree' | 'raw'>('tree');

  if (!isOpen) return null;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(form, null, 2));
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(form, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${form.name || form.title.toLowerCase().replace(/\s+/g, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Form JSON Schema</h2>
          <div className="flex items-center gap-2">
            <div className="flex bg-gray-100 rounded-md p-1">
              <Button
                size="sm"
                variant={viewMode === 'tree' ? 'default' : 'ghost'}
                onClick={() => setViewMode('tree')}
                className="h-7 px-3"
              >
                🌳 Tree
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'raw' ? 'default' : 'ghost'}
                onClick={() => setViewMode('raw')}
                className="h-7 px-3"
              >
                📄 Raw
              </Button>
            </div>
            <Button size="sm" variant="outline" onClick={copyToClipboard}>
              📋 Copy
            </Button>
            <Button size="sm" variant="outline" onClick={downloadJson}>
              💾 Download
            </Button>
            <Button size="sm" variant="ghost" onClick={onClose}>
              ✕
            </Button>
          </div>
        </div>

        {/* JSON Content */}
        <div className="flex-1 overflow-auto p-4">
          {viewMode === 'tree' ? (
            <div className="bg-gray-50 p-4 rounded-lg">
              <CollapsibleJsonViewer data={form} />
            </div>
          ) : (
            <pre className="bg-gray-50 p-4 rounded-lg text-sm overflow-auto">
              <code>{JSON.stringify(form, null, 2)}</code>
            </pre>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Form: {form.title}</span>
            <span>Fields: {form.fields.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
