import React from 'react';

import cx from 'clsx';

import { states } from '@/components/UI/atoms/SubtaskState/Assets';

import classes from './SubtaskState.module.scss';

interface IProps {
  type: keyof typeof states;
  amountOfDoneTasks?: string;
  amountOfTasksToDo?: string;
}

export function SubtaskState({
  type,
  amountOfTasksToDo,
  amountOfDoneTasks,
}: IProps) {
  const state = states[type]({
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
