import React, { createContext, useContext } from 'react';

interface ViewportContextType {
  viewport: 'desktop' | 'mobile';
}

const ViewportContext = createContext<ViewportContextType>({ viewport: 'desktop' });

export const useViewport = () => useContext(ViewportContext);

export const ViewportProvider: React.FC<{ viewport: 'desktop' | 'mobile'; children: React.ReactNode }> = ({ 
  viewport, 
  children 
}) => {
  return (
    <ViewportContext.Provider value={{ viewport }}>
      {children}
    </ViewportContext.Provider>
  );
};
