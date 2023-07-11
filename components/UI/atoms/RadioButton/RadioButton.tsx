import React, { MouseEvent } from 'react';

import { Text } from '../Text/Text';

import classes from './RadioButton.module.scss';

type IProps = {
  id?: string;
  label?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

export function RadioButton({ id, label, onClick }: IProps) {
  return (
    <button className={classes.radio} onClick={onClick}>
      <input type="radio" id={id} className={classes.input} />
      {label ? (
        <div className={classes.radio__lable}>
          <Text as="label" variant="pill" htmlFor={id}>
            {label}
          </Text>
        </div>
      ) : null}
    </button>
  );
}
