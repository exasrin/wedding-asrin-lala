import React from 'react';
import styles from './MasonryGrid.module.css';

interface MasonryGridProps {
  children: React.ReactNode;
}

export function MasonryGrid({ children }: MasonryGridProps): JSX.Element {
  return <div className={styles.masonryGrid}>{children}</div>;
}
