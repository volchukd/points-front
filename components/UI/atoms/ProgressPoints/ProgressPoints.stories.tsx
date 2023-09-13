import { Meta, StoryObj } from '@storybook/react';

import { ProgressPoints } from './ProgressPoints';

const meta: Meta<typeof ProgressPoints> = {
  title: 'Atoms/ProgressPoints',
  component: ProgressPoints,
};

export default meta;

type Story = StoryObj<typeof ProgressPoints>;

export const Default: Story = {
  args: {
    titleObg: [
      { title: 'Подготовка документов к переезду' },
      { title: 'Подготовка питомца к переезду' },
      { title: 'Подача на внж ' },
      { title: 'После переезда' },
      { title: 'После переезда' },
    ],
    maxStep: 5,
    currentStep: 3,
  },
};
