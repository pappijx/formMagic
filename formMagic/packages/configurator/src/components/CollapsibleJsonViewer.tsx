import React, { useState } from 'react';
import { Button } from '@form-magic/ui';

interface CollapsibleJsonViewerProps {
  data: any;
  level?: number;
  name?: string;
}

export function CollapsibleJsonViewer({ data, level = 0, name }: CollapsibleJsonViewerProps) {
  const [isExpanded, setIsExpanded] = useState(level < 2); // Auto-expand first 2 levels
  
  const indent = '  '.repeat(level);
  const nextIndent = '  '.repeat(level + 1);

  if (data === null) {
    return <span className="text-gray-500">null</span>;
  }

  if (typeof data === 'string') {
    return <span className="text-green-600">"{data}"</span>;
  }

  if (typeof data === 'number' || typeof data === 'boolean') {
    return <span className="text-blue-600">{String(data)}</span>;
  }

  if (Array.isArray(data)) {
    if (data.length === 0) {
      return <span className="text-gray-600">[]</span>;
    }

    return (
      <div>
        <Button
          variant="ghost"
          size="sm"
          className="h-auto p-0 font-mono text-left hover:bg-transparent"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="text-gray-600">
            {isExpanded ? '▼' : '▶'} [{data.length} items]
          </span>
        </Button>
        {isExpanded && (
          <div className="ml-4">
            {data.map((item, index) => (
              <div key={index} className="font-mono text-sm">
                <span className="text-gray-500">{nextIndent}{index}: </span>
                <CollapsibleJsonViewer data={item} level={level + 1} />
                {index < data.length - 1 && <span className="text-gray-500">,</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (typeof data === 'object') {
    const keys = Object.keys(data);
    if (keys.length === 0) {
      return <span className="text-gray-600">{'{}'}</span>;
    }

    return (
      <div>
        <Button
          variant="ghost"
          size="sm"
          className="h-auto p-0 font-mono text-left hover:bg-transparent"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="text-gray-600">
            {isExpanded ? '▼' : '▶'} {name ? `${name}: ` : ''}{'{'}
            {!isExpanded && `${keys.length} properties}`}
          </span>
        </Button>
        {isExpanded && (
          <div className="ml-4">
            {keys.map((key, index) => (
              <div key={key} className="font-mono text-sm">
                <span className="text-purple-600">"{key}"</span>
                <span className="text-gray-500">: </span>
                <CollapsibleJsonViewer data={data[key]} level={level + 1} name={key} />
                {index < keys.length - 1 && <span className="text-gray-500">,</span>}
              </div>
            ))}
            <div className="font-mono text-sm text-gray-500">{indent}{'}'}</div>
          </div>
        )}
      </div>
    );
  }

  return <span>{String(data)}</span>;
}
