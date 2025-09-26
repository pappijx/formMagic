import React, { useState, useEffect } from 'react';
import { Button } from '@form-magic/ui';
import { FormValues } from '@form-magic/form-schema';

interface SubmissionPopoverProps {
  submissionData: FormValues | null;
  isHighlighted: boolean;
  onClose: () => void;
}

export function SubmissionPopover({ submissionData, isHighlighted, onClose }: SubmissionPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Auto-open when new submission data arrives
  useEffect(() => {
    if (submissionData && isHighlighted) {
      setIsOpen(true);
    }
  }, [submissionData, isHighlighted]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (isHighlighted) {
      onClose();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Popover */}
      {isOpen && submissionData && (
        <div className="absolute bottom-16 right-0 w-96 max-h-96 bg-white border rounded-lg shadow-lg p-4 overflow-auto">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-900">Form Submission</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
          <pre className="text-sm text-gray-700 whitespace-pre-wrap bg-gray-50 p-3 rounded">
            {JSON.stringify(submissionData, null, 2)}
          </pre>
        </div>
      )}

      {/* Toggle Button */}
      <Button
        onClick={handleToggle}
        className={`rounded-full w-12 h-12 shadow-lg transition-all ${
          isHighlighted 
            ? 'bg-green-500 hover:bg-green-600 animate-pulse' 
            : 'bg-blue-500 hover:bg-blue-600'
        }`}
        title="View Form Submission"
      >
        📋
      </Button>
    </div>
  );
}
