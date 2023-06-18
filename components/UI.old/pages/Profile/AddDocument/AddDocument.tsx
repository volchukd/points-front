import React from 'react';

import classes from './AddDocument.module.scss';
import AddDoc from './addDoc.svg';

interface Props {
  name: string,
  action?: () => void,
}

export function AddDocument({
  name, action,
}: Props) {
  return (
    <button type="button" className={classes.document} onClick={action}>
      <div>
        <AddDoc />
      </div>
      <div className={classes.document__name}>{name}</div>
    </button>
  );
}
