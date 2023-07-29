import { MarkSvg } from './MarkSvg';

import classes from './InputCheckbox.module.scss';

interface ICommonProps {
  name: string;
  checked: boolean;
  required?: boolean;
  disabled?: boolean;
}

interface IPropsWithValue extends ICommonProps {
  onChange: (value: string) => void;
  value: string;
}

interface IPropsWithoutValue extends ICommonProps {
  onChange: (value: boolean) => void;
  value?: never;
}

export function InputChecbox({
  name,
  checked,
  onChange,
  value,
  required,
  disabled,
}: IPropsWithValue | IPropsWithoutValue) {
  return (
    <div className={classes.checkbox}>
      <input
        className={classes.checkbox__input}
        type="checkbox"
        name={name}
        checked={checked}
        onChange={() =>
          typeof value === 'string' ? onChange(value) : onChange(!checked)
        }
        required={required}
        disabled={disabled}
      />
      <MarkSvg className={classes.checkbox__mark} />
    </div>
  );
}
