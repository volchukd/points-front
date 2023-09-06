import { Meta, StoryObj } from '@storybook/react';

import { FormQuestion } from '@/components/UI/organisms/FormQuestionNoNested/FormQuestion';
import { nestedFormQuestionObj } from '@/components/UI/organisms/FormQuestionNoNested/config';

const meta: Meta<typeof FormQuestion> = {
  title: 'Organisms/FormQuestionNoNested',
  component: FormQuestion,
};

export default meta;

type Story = StoryObj<typeof FormQuestion>;

export const Default: Story = {
  args: {
    formQuestion: nestedFormQuestionObj,
  },
};
