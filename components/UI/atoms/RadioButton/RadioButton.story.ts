// eslint-disable-next-line import/no-extraneous-dependencies
import { StoryObj, Meta } from '@storybook/react';

import { RadioButton } from './RadioButton';

const meta: Meta<typeof RadioButton> = {
  title: 'Atoms/RadioButton',
  component: RadioButton,
};

export default meta;

type Story = StoryObj<typeof RadioButton>;

export const Default: Story = {
  args: {
    lable: 'Aaaaaaaaaaaa',
  },
};
