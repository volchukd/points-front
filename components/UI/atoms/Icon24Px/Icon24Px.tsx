import cx from 'clsx';

import type { Color } from '@/common/types';

import { icons, gradients } from './assets';

import classes from './Icon24Px.module.scss';

interface IProps {
  name: keyof typeof icons;
  color?: Extract<
    Color,
    | 'black'
    | 'gray90'
    | 'gray70'
    | 'gray30'
    | 'blue'
    | 'red'
    | 'primaryGradient'
  >;
}

export function Icon24Px({ name, color = 'gray90' }: IProps) {
  const gradient = getGradient(color);
  return (
    <div className={cx(classes.icon, classes[color])}>
      {icons[name](gradient)}
    </div>
  );
}

function getGradient(color: string) {
  const gradient = {
    primaryGradient: gradients.primary,
  }[color];

  if (gradient) {
    return gradient();
  }

  return undefined;
}
