import classes from './RadioButton.module.scss';

type IProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
};

export function RadioButton({
  name,
  value,
  onChange,
  disabled,
  required,
}: IProps) {
  return (
    <input
      className={classes.input}
      type="radio"
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      required={required}
    />
  );
}
