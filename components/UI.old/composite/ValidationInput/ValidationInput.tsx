import React from 'react';

import classes from './ValidationInput.module.scss';

import { Input } from '../../core/Input';

interface Props {
  name: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  multiline: boolean;
}

export function ValidationInput({
  name,
  value,
  placeholder,
  onChange,
  multiline,
}: Props) {
  const [touched, setTouched] = React.useState<boolean>(false);
  const handleFocusEvent = () => {
    if (!value) {
      setTouched(true);
    }
  };
  return (
    <div className={classes.search}>
      <Input
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        multiline={multiline}
        onBlur={handleFocusEvent}
      />
      {!touched ? null : (
        <span className={classes.search__text}>
          Обязательно для заполнения!
        </span>
      )}
    </div>
  );
}
