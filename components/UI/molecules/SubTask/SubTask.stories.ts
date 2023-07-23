import { Meta, StoryObj } from '@storybook/react';

import { SubTask } from '@/components/UI/molecules/SubTask/SubTask';

const meta: Meta<typeof SubTask> = {
  title: 'Molecules/Quest/SubTask',
  component: SubTask,
};

export default meta;

type Story = StoryObj<typeof SubTask>;

export const Default: Story = {
  args: {
    title: 'Подготовка документов к переезду',
    subTaskStateProps: {
      type: 'actual',
      amountOfDoneTasks: '1',
      amountOfTasksToDo: '5',
    },
    buttonOnClick: () => console.log('click'),
  },
};
