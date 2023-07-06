import { StoryObj, Meta } from '@storybook/react';

import { ContainerCard } from './ContainerCard';
// import { Text } from '../Text/Text';
// import { Button } from '../Button/Button';

const meta: Meta<typeof ContainerCard> = {
  title: 'Atoms/ContainerCard',
  component: ContainerCard,
};

export default meta;

type Story = StoryObj<typeof ContainerCard>;

export const Default: Story = {
  args: {
    title: 'Выберите страну для переезда',
    description: 'Расскажем по пунктам, как безопасно переехать в новое место',
  },
};
