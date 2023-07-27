import React from 'react';

import { TSubTaskStates } from '@/common/types';
import { Icon32Px } from '@/components/UI/atoms/Icon32Px';
import { SubtaskState } from '@/components/UI/atoms/SubtaskState';
import { Text } from '@/components/UI/atoms/Text/Text';

import classes from './SubTask.module.scss';

interface ISubtaskStateProps {
  type: TSubTaskStates;
  amountOfDoneTasks?: string;
  amountOfTasksToDo?: string;
}

interface IProps {
  title: string;
  subTaskStateProps: ISubtaskStateProps;
  buttonOnClick: () => void;
}

export function SubTask({ title, subTaskStateProps, buttonOnClick }: IProps) {
  return (
    <div className={classes.subtask}>
      <div className={classes.subtask__content}>
        <SubtaskState {...subTaskStateProps} />

        <Text as="h2" variant="large">
          {title}
        </Text>
      </div>

      <button
        type="button"
        className={classes.subtask__button}
        onClick={() => buttonOnClick()}
      >
        <Icon32Px name="arrowForward" color="blue" />
      </button>
    </div>
  );
}
