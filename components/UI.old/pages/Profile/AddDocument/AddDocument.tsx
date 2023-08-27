import React from 'react';

import AddDoc from './addDoc.svg';

import classes from './AddDocument.module.scss';

interface Props {
  name: string;
  action?: () => void;
}

export function AddDocument({ name, action }: Props) {
  return (
    <button type="button" className={classes.document} onClick={action}>
      <div>
        <AddDoc />
      </div>
      <div className={classes.document__name}>{name}</div>
    </button>
  );
}
