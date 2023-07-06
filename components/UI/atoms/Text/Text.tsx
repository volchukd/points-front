import React, { ComponentProps, ElementType } from 'react';

import cx from 'clsx';

import type { Color } from '@/common/types';

import classes from './Text.module.scss';

type IProps<E extends ElementType = ElementType> = {
  variant?: 'pill' | 'menu' | 'button' | 'small' | 'middle' | 'large';
  as?: E;
  className?: string;
  children: React.ReactNode;
  color?: Extract<
    Color,
    'black' | 'white' | 'gray70' | 'gray30' | 'blue' | 'red'
  >;
};

type TextProps<E extends ElementType> = IProps<E> &
  Omit<ComponentProps<E>, keyof IProps>;

const defalteElement = 'span';

export function Text<E extends ElementType = typeof defalteElement>({
  variant = 'pill',
  as,
  color = 'black',
  children,
  className,
  ...IProps
}: TextProps<E>) {
  const textClasses = cx(
    [classes.text],
    {
      [classes[variant]]: variant,
      [classes[as as string]]: as as string,
    },
    [classes[color]],
    className,
  );

  const TagName = as || defalteElement;

  return React.createElement(
    TagName,
    { ...IProps, className: cx(textClasses, color, className) },
    children,
  );
}
