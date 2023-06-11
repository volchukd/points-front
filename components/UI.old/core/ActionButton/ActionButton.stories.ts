import type { Meta, StoryObj } from '@storybook/react';

import {
  ActionButton,
  ActionButtonVariants,
  ActionButtonSizes,
} from './ActionButton';

// More on how to set up stories at: https://storybook.js.org/docs/react/writing-stories/introduction
const meta: Meta<typeof ActionButton> = {
  title: 'Example/ActionButton',
  component: ActionButton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ActionButton>;

// More on writing stories with args: https://storybook.js.org/docs/react/writing-stories/args
export const Primary: Story = {
  args: {
    text: 'Button',
    variant: ActionButtonVariants.primary,
    size: ActionButtonSizes.sm,
  },
};
