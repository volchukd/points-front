import { useState } from 'react';

import { MantineProvider } from '@mantine/core';
import { DateInput, DateInputProps } from '@mantine/dates';

import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import classes from './DateInputEntry.module.scss';

const dateParser: DateInputProps['dateParser'] = (input) => {
  if (input === 'WW2') {
    return new Date(1939, 8, 1);
  }
  return new Date(input);
};

export function DateInputEntry() {
  const [value, setValue] = useState<Date | null>(null);
  return (
    <MantineProvider>
      <DateInput
        dateParser={dateParser}
        value={value}
        onChange={setValue}
        valueFormat="DD.MM.YYYY"
        placeholder="Дата рождения"
        classNames={{
          input: classes.input,
        }}
        aria-label="date entry"
      />
    </MantineProvider>
  );
}
