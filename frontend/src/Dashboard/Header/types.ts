import React from 'react';

export type headerContentItem = {
  text: string;
  color: React.CSSProperties['color'];
  id: string;
}

export type headerContent = headerContentItem[];
