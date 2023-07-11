import React, { MouseEvent } from 'react';

import { Text } from '../Text/Text';

import classes from './InputCheckbox.module.scss';

type IProps = {
  id?: string;
  label?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

export function InputChecbox({ id, label, onClick }: IProps) {
  return (
    <button className={classes.checkbox} onClick={onClick}>
      <input type="checkbox" id={id} className={classes.input} />
      {label ? (
        <div className={classes.checkbox__lable}>
          <Text as="label" variant="pill" htmlFor={id}>
            {label}
          </Text>
        </div>
      ) : null}
    </button>
  );
}
