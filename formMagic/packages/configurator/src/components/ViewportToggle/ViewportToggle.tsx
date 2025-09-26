import React from 'react';
import { Button } from '@form-magic/ui';

interface ViewportToggleProps {
  viewport: 'desktop' | 'mobile';
  onViewportChange: (viewport: 'desktop' | 'mobile') => void;
}

export function ViewportToggle({ viewport, onViewportChange }: ViewportToggleProps) {
  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-md p-1">
      <Button
        variant={viewport === 'desktop' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onViewportChange('desktop')}
        className="h-7 px-2 text-xs"
      >
        🖥️
      </Button>
      <Button
        variant={viewport === 'mobile' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onViewportChange('mobile')}
        className="h-7 px-2 text-xs"
      >
        📱
      </Button>
    </div>
  );
}
