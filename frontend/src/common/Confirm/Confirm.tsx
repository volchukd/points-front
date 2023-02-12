import React from 'react';

import { Radio } from '../Radio/Radio';

import classes from './Confirm.module.scss';

interface ConfirmProps {
  id: string;
  name: string;
  confirmed: null | boolean; // Если null ни один не будет выбран
  onChange: (value: boolean) => void;
  text: string;
}

export function Confirm({
  id, name, confirmed, onChange, text,
}: ConfirmProps) {
  const yesId = `${id}y`;
  const noId = `${id}n`;
  return (
    <div className={classes.confirm}>
      <span className={classes.confirm__header}>{text}</span>
      <Radio
        key={yesId}
        id={yesId}
        name={name}
        value="true"
        checked={confirmed ?? false}
        className={classes.confirm__radio}
        onChange={() => onChange(true)}
        text="Да"
      />
      <Radio
        key={noId}
        id={noId}
        name={name}
        value="false"
        checked={confirmed === null ? false : !confirmed}
        className={classes.confirm__radio}
        onChange={() => onChange(false)}
        text="Нет"
      />
    </div>
  );
}
