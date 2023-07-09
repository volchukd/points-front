import React, { ComponentProps } from 'react';

import cx from 'clsx';

import type { Color } from '@/common/types';

import classes from './Text.module.scss';

type TextElement =
  | 'p'
  | 'span'
  | 'a'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'div'
  | 'label';

type IProps<E extends TextElement = 'span'> = {
  variant?:
    | 'pill'
    | 'menu'
    | 'button'
    | 'small'
    | 'middle'
    | 'large'
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4';
  as?: E;
  className?: string;
  maxLines?: number;
  color?: Extract<
    Color,
    | 'black'
    | 'white'
    | 'gray70'
    | 'gray30'
    | 'gray20'
    | 'ligthBlue'
    | 'blue'
    | 'orange'
    | 'primaryGradient'
  >;
  children: React.ReactNode;
};

type TextProps<E extends TextElement> = IProps<E> &
  Omit<ComponentProps<E>, keyof IProps<E>>;

export function Text<E extends TextElement = 'span'>({
  variant = 'pill',
  as = 'span' as E,
  color = 'black',
  children,
  className,
  maxLines,
  ...props
}: TextProps<E>) {
  const textClasses = cx(
    classes.text,
    classes[variant],
    classes[color],
    className,
  );

  const TagName = as || 'span';

  const inlineStyle = maxLines
    ? {
        WebkitLineClamp: maxLines,
        WebkitBoxOrient: 'vertical',
        display: '-webkit-box',
        overflow: 'hidden',
      }
    : {};

  return React.createElement(
    TagName,
    {
      ...props,
      style: inlineStyle,
      className: cx(textClasses, classes[color], className),
    },
    children,
  );
}
