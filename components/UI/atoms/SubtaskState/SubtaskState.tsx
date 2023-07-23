import React from 'react';

import cx from 'clsx';

import { TSubTaskStates } from '@/common/types';
import { subTaskStates } from '@/components/UI/atoms/SubtaskState/Assets';

import classes from './SubtaskState.module.scss';

interface IProps {
  type: TSubTaskStates;
  amountOfDoneTasks?: string;
  amountOfTasksToDo?: string;
}

export function SubtaskState({
  type,
  amountOfTasksToDo,
  amountOfDoneTasks,
}: IProps) {
  const state = subTaskStates[type]({
    amountOfTasksToDo,
    amountOfDoneTasks,
  });
  return (
    <div
      className={cx(classes.subtaskState, {
        [classes.subtaskState_blue]: type === 'actual',
      })}
    >
      {state}
    </div>
  );
}
