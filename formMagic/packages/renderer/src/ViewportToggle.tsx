import React from 'react';
import { Button } from '@form-magic/ui';

interface ViewportToggleProps {
  viewport: 'desktop' | 'mobile';
  onViewportChange: (viewport: 'desktop' | 'mobile') => void;
}

export function ViewportToggle({ viewport, onViewportChange }: ViewportToggleProps) {
  return (
    <div className="flex items-center gap-2 p-2 bg-gray-100 rounded-lg">
      <Button
        variant={viewport === 'desktop' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onViewportChange('desktop')}
      >
        🖥️ Desktop
      </Button>
      <Button
        variant={viewport === 'mobile' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onViewportChange('mobile')}
      >
        📱 Mobile
      </Button>
    </div>
  );
}
