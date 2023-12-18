import { Meta, StoryObj } from '@storybook/react';

import { InputDropDown } from './InputDropDown';

const meta: Meta<typeof InputDropDown> = {
  title: 'molecules/Input/InputDropDown',
  component: InputDropDown,
};

export default meta;

type Story = StoryObj<typeof InputDropDown>;

export const Default: Story = {
  args: {
    id: '1',
    label: 'Label',
    disabled: false,
    hasError: false,
    errorMessage: 'Error message',
    items: [
      {
        id: 'djshfjksdfjksd',
        imgURL: '',
        title: 'Турция',
      },
      {
        id: 'djshfjksdfjksd',
        imgURL: '',
        title: 'Россия',
      },
      {
        id: 'djshfjksdfjksd',
        imgURL: '',
        title: 'Сербия',
      },
    ],
  },
};
