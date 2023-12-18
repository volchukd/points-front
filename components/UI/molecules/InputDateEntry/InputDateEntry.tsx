import { useState } from 'react';

import cx from 'clsx';

import { DatePicker } from '../../atoms/DatePicker/DatePicker';
import { Icon32Px } from '../../atoms/Icon32Px';
import { InputWrapper } from '../InputWrapper/InputWrapper';

import classes from './InputDateEntry.module.scss';

interface IProps {
  id: string;
  label: string;
  errorMessage: string;
  hasError: boolean;
  disabled: boolean;
}
export function InputDateEntry({
  id,
  label,
  errorMessage,
  hasError,
  disabled,
}: IProps) {
  const [value, setValue] = useState<Date | null>(null);
  const [click, setClick] = useState<boolean>(false);

  const activDate = () => {
    setClick(true);
  };

  const onBlurHandler = () => {
    setClick(false);
  };

  const inputHasValue = value !== null;
  return (
    <InputWrapper
      label={label}
      id={id}
      inputHasValue={inputHasValue}
      errorMessage={errorMessage}
      hasError={hasError}
      disabled={disabled}
    >
      <div
        className={cx(classes.container, {
          [classes.container_withValue]: inputHasValue || click,
          [classes.container_disabled]: disabled,
        })}
      >
        <button onFocus={activDate} onBlur={onBlurHandler}>
          <DatePicker dateValue={setValue} disabled={disabled} />
        </button>
      </div>
      <div className={classes.icon}>
        <Icon32Px name="calendar" />
      </div>
    </InputWrapper>
  );
}
