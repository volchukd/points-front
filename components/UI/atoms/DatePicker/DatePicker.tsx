import { useState } from 'react';

import { MantineProvider } from '@mantine/core';
import { DateInput, DateInputProps } from '@mantine/dates';

import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import classes from './DatePicker.module.scss';

interface IProps {
  dateValue: (selectedDate: Date | null) => void;
  disabled: boolean;
}
const dateParser: DateInputProps['dateParser'] = (input) => {
  if (input === 'WW2') {
    return new Date(1939, 8, 1);
  }
  return new Date(input);
};

export function DatePicker({ dateValue, disabled }: IProps) {
  const [value, setValue] = useState<Date | null>(null);
  const changeDateValue = (selectedDate: Date | null) => {
    setValue(selectedDate);
    dateValue(selectedDate);
  };
  return (
    <MantineProvider>
      <DateInput
        dateParser={dateParser}
        value={value}
        onChange={changeDateValue}
        valueFormat="DD.MM.YYYY"
        placeholder="Дата рождения"
        classNames={{
          input: classes.input,
        }}
        aria-label="date entry"
        styles={{
          input: disabled ? { background: '#cfcfcf' } : {},
        }}
      />
    </MantineProvider>
  );
}
