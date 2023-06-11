import React from 'react';
// import DOMPurify from 'isomorphic-dompurify';

import classes from './Text.module.scss';

export function Text({ value }: { value: string }) {
  // const sanitize = DOMPurify.sanitize(value);
  return (
    <div className={classes.Text} dangerouslySetInnerHTML={{ __html: value }} />
  );
}
