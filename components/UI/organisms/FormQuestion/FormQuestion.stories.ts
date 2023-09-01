import { Meta, StoryObj } from '@storybook/react';

import { FormQuestion } from '@/components/UI/organisms/FormQuestion/FormQuestion';
import { formQuestionObj } from '@/components/UI/organisms/FormQuestion/config';

const meta: Meta<typeof FormQuestion> = {
  title: 'Organisms/FormQuestion',
  component: FormQuestion,
};

export default meta;

type Story = StoryObj<typeof FormQuestion>;

export const Default: Story = {
  args: {
    formQuestion: formQuestionObj,
  },
};
