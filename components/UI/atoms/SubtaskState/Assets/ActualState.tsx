import React from 'react';

import { Text } from '@/components/UI/atoms/Text/Text';

interface IProps {
  amountOfDoneTasks?: string;
  amountOfTasksToDo?: string;
}

export function ActualState({
  amountOfDoneTasks,
  amountOfTasksToDo,
}: IProps): React.ReactNode {
  return (
    <Text variant="button" color="white">
      {amountOfDoneTasks}/{amountOfTasksToDo}
    </Text>
  );
}
