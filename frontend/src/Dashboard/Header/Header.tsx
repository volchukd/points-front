import React from 'react';

import classes from './Header.module.scss';

import { headerContent, headerContentItem } from './types';

interface HeaderItemProps {
  text: string;
  color: React.CSSProperties['color'];
}

function HeaderItem({ text, color }: HeaderItemProps) {
  return (
    <span style={{ color }}>
      {text}
    </span>
  );
}

interface HeaderProps {
  content: headerContent;
}

export function Header({ content }: HeaderProps) {
  return (
    <div className={classes.header}>
      {content.map((item: headerContentItem) => (
        <HeaderItem text={item.text} color={item.color} key={item.id} />
      ))}
    </div>
  );
}
