import { StoryObj, Meta } from '@storybook/react';

import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Buttons',
  component: Button,
  argTypes: {
    variant: {
      control: {
        type: 'select',
        option: ['primary', 'secondary'],
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    text: 'Button',
  },
};
