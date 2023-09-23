import React from 'react';

import clsx from 'clsx';

import { Text } from '@/components/UI/atoms/Text';

import classes from './ResidencePermitInfo.module.scss';

interface IProps {
  description: string;
  hasIcon: boolean;
  icon?: string;
  className?: string;
}

export function ResidencePermitInfo({
  description,
  hasIcon,
  icon,
  className,
}: IProps) {
  return (
    <div
      className={clsx(classes.residencePermitInfo, className, {
        [classes.residencePermitInfo__withIcon]: hasIcon,
      })}
    >
      {hasIcon && icon ? <img src={icon} alt={description} /> : null}
      <Text variant="large" as={hasIcon ? 'span' : 'h4'}>
        {description}
      </Text>
    </div>
  );
}
