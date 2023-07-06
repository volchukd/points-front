import { Text } from '../Text/Text';

import classes from './RadioButton.module.scss';

type IProps = {
  selected?: boolean;
  lable?: string;
};

export function RadioButton({ selected = true, lable }: IProps) {
  return (
    <div className={classes.radio}>
      {selected ? (
        <div className={classes.radio__select} id="radio" />
      ) : (
        <div className={classes.radio__unselect} id="radio" />
      )}
      <div className={classes.radio__text}>
        <Text as="label" variant="pill" htmlFor="radio">
          {lable}
        </Text>
      </div>
    </div>
  );
}
