import { StoryObj, Meta } from '@storybook/react';

import { PlusMinus } from './PlusMinus';

const meta: Meta<typeof PlusMinus> = {
  title: 'Atoms/PlusMinus',
  component: PlusMinus,
  argTypes: {
    variant: {
      control: {
        type: 'select',
        option: ['plus', 'minus'],
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof PlusMinus>;

export const Default: Story = {
  args: {
    variant: 'plus',
  },
};
