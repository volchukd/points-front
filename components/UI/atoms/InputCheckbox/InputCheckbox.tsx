import { Text } from '../Text/Text';

import classes from './InputCheckbox.module.scss';

type IProps = {
  id?: string;
  label?: string;
};

export function InputChecbox({ id, label }: IProps) {
  return (
    <div className={classes.checkbox}>
      <input type="checkbox" id={id} className={classes.input} />
      {label ? (
        <div className={classes.checkbox__text}>
          <Text as="label" variant="pill" htmlFor={id}>
            {label}
          </Text>
        </div>
      ) : null}
    </div>
  );
}
