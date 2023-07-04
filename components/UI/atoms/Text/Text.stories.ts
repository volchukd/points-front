import { StoryObj, Meta } from '@storybook/react';

import { Text } from './Text';

const meta: Meta<typeof Text> = {
  title: 'Atoms/Text',
  component: Text,
  argTypes: {
    variant: {
      control: {
        type: 'select',
        options: ['pill', 'menu', 'button', 'small', 'middle', 'large'],
      },
    },
    as: {
      control: {
        type: 'select',
        options: ['h1', 'h2', 'h3', 'h4', 'p', 'span', 'div'],
      },
    },
    color: {
      control: 'color',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Text>;

export const Default: Story = {
  args: {
    children: 'Text',
  },
};

export const H1: Story = {
  args: {
    children: 'Text',
    as: 'h1',
  },
};

export const H2: Story = {
  args: {
    children: 'Text',
    as: 'h2',
  },
};

export const H3: Story = {
  args: {
    children: 'Text',
    as: 'h3',
  },
};

export const H4: Story = {
  args: {
    children: 'Text',
    as: 'h4',
  },
};
