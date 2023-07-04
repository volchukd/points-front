import React, { ElementType, HTMLAttributes } from 'react';

import cx from 'clsx';

import classes from './Text.module.scss';

interface IProps extends HTMLAttributes<HTMLElement> {
  variant?: 'pill' | 'menu' | 'button' | 'small' | 'middle' | 'large';
  as?: ElementType;
  color?: string;
  newClass?: string;
}

export function Text<T extends ElementType = 'span'>({
  variant = 'pill',
  as: Component = 'span',
  color,
  children,
  newClass,
  ...IProps
}: IProps) {
  const textClasses = cx(
    [classes.text],
    {
      [classes[variant]]: variant,
      [classes[Component as string]]: Component as string,
    },
    newClass
  );

  const style = color ? { color: color } : {};

  return React.createElement(
    Component,
    { ...IProps, className: textClasses, style, newClass },
    children,
  );
}

