import React from 'react';

import cx from 'clsx';

import { TStatusIconStatus } from '@/common/types';
import { Icon32Px } from '@/components/UI/atoms/Icon32Px';
import { StatusIcon } from '@/components/UI/atoms/StatusIcon';
import { Text } from '@/components/UI/atoms/Text/Text';

import classes from './Task.module.scss';

interface IProps {
  title: string;
  status: TStatusIconStatus;
  buttonOnClick: () => void;
  specificDateInfo?: string;
  specificDate?: string;
}

export function Task({
  title,
  specificDateInfo,
  specificDate,
  status,
  buttonOnClick,
}: IProps) {
  const isTaskNotAvailable = status === 'notAvailable';
  const hasSpecificDate = status === 'inProcessWithSpecificDate';
  const hasSpecificDateOrInfo = specificDate || specificDateInfo;

  return (
    <div
      className={cx(classes.task, {
        [classes.task_notAvailable]: isTaskNotAvailable,
      })}
    >
      <div className={classes.task__content}>
        <div className={classes.task__info}>
          <StatusIcon status={status} />

          <Text variant="large" color={isTaskNotAvailable ? 'gray30' : 'black'}>
            {title}
          </Text>
        </div>

        <button
          type="button"
          className={classes.task__button}
          onClick={() => buttonOnClick()}
        >
          <Icon32Px name="arrowForward" color="blue" />
        </button>
      </div>

      {hasSpecificDate && hasSpecificDateOrInfo && (
        <div className={classes.task__specificDate}>
          <Text variant="small" color="gray70">
            {specificDateInfo}
          </Text>

          <Text variant="small" color="black">
            {specificDate && <>({specificDate})</>}
          </Text>
        </div>
      )}
    </div>
  );
}
