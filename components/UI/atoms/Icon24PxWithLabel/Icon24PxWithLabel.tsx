import { Icon24Px, Icon24PxColor, Icon24PxName } from '../Icon24Px';
import { Text, TextColor, TextVariant } from '../Text';

import classes from './Icon24PxWithLabel.module.scss';

interface IProps {
  label: string;
  iconName: Icon24PxName;
  color: Icon24PxColor & TextColor;
  textVariant?: TextVariant;
}

export function Icon24PxWithLabel({
  iconName,
  textVariant = 'menu',
  label,
  color,
}: IProps) {
  return (
    <div className={classes.icon}>
      <Icon24Px name={iconName} color={color} />
      <Text color={color} variant={textVariant}>
        {label}
      </Text>
    </div>
  );
}
