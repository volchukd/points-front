import { StoryObj, Meta } from '@storybook/react';

import { InputChecbox } from './InputCheckbox';

const meta: Meta<typeof InputChecbox> = {
  title: 'Atoms/InputChecbox',
  component: InputChecbox,
};

export default meta;

type Story = StoryObj<typeof InputChecbox>;

export const Default: Story = {
  args: {
    id: 'dsfs',
    label: 'Label',
  },
};
