import { Meta, StoryObj } from '@storybook/react';

import { SubtaskState } from '@/components/UI/atoms/SubtaskState/SubtaskState';

const meta: Meta<typeof SubtaskState> = {
  title: 'Atoms/Other/SubtaskState',
  component: SubtaskState,
};

export default meta;

type Story = StoryObj<typeof SubtaskState>;

export const Default: Story = {
  args: {
    type: 'actual',
  },
};
