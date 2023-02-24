import React from 'react';
import { Radio } from '../../common/Radio/Radio';

import classes from './style.module.scss';

interface Props {
  getValue: (index: number, subValueName?: string) => string | number | boolean | null | undefined;
  setValue: (
    newValue: string | number | boolean | undefined,
    index: number,
    subValueName?: string
  ) => void;
}

const INDEX = 1;

export function Second({ getValue, setValue }: Props) {
  return (
    <>
      <h2 className={classes.fields__header}>У вас есть работа?</h2>
      <div className={classes.fields}>
        <Radio
          key="Да"
          id="Да"
          name="job"
          value
          checked={getValue(INDEX) as boolean ?? false}
          onChange={(val) => setValue(val, INDEX)}
          text="Да"
        />
        <Radio
          key="Нет"
          id="Нет"
          name="job"
          value={false}
          checked={getValue(INDEX) === false}
          onChange={(val) => setValue(val, INDEX)}
          text="Нет"
        />
      </div>
    </>
  );
}
