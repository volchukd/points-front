import cx from 'clsx';

import { Text } from '../Text';

import classes from './Switch.module.scss';

interface IProps {
  text: string;
  selected: boolean;
}

export function Switch({ text, selected }: IProps) {
  const buttonClassName = cx(classes.switch, {
    [classes.switch__selected]: selected,
  });
  return (
    <div className={buttonClassName}>
      <Text color={selected ? 'white' : 'blue'} variant="h4">
        {text}
      </Text>
    </div>
  );
}
