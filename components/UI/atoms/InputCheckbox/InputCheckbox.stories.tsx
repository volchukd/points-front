import { StoryObj, Meta } from '@storybook/react';

import { InputChecbox } from './InputCheckbox';

const meta: Meta<typeof InputChecbox> = {
  title: 'Atoms/Inputs/InputChecbox',
  component: InputChecbox,
  parameters: {
    docs: {
      description: {
        component: '❗ Компонент должен быть обёрнут в label',
      },
    },
  },
  decorators: [
    (Story) => (
      <label style={{ cursor: 'pointer' }}>
        <Story />
      </label>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof InputChecbox>;

export const Default: Story = {};
