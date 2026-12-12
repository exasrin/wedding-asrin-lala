import React, { createContext, useContext, ReactNode } from 'react';
import { GetGalleryPhotos } from '../application/use-cases/GetGalleryPhotos';
import { GetSectionContent } from '../application/use-cases/GetSectionContent';

interface Dependencies {
  getGalleryPhotos: GetGalleryPhotos;
  getSectionContent: GetSectionContent;
}

const DependencyContext = createContext<Dependencies | null>(null);

export function DependencyProvider({
  dependencies,
  children,
}: {
  dependencies: Dependencies;
  children: ReactNode;
}): JSX.Element {
  return (
    <DependencyContext.Provider value={dependencies}>
      {children}
    </DependencyContext.Provider>
  );
}

export function useDependencies(): Dependencies {
  const context = useContext(DependencyContext);
  if (!context) {
    throw new Error('useDependencies must be used within DependencyProvider');
  }
  return context;
}
