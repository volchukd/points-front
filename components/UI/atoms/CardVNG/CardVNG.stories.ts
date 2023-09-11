import { StoryObj, Meta } from '@storybook/react';

import { CardVNG } from './CardVNG';

const meta: Meta<typeof CardVNG> = {
  title: 'Atoms/CardVNG',
  component: CardVNG,
};

export default meta;

type Story = StoryObj<typeof CardVNG>;

export const Default: Story = {
  args: {
    title: 'ВНЖ для цифровых кочевников ',
    description: 'Для тех, кто планирует открывать бизнес в новой стране',
    cost: 300,
    col: '1 - 3 дня',
    requirements: 'Простые требования к документам',
    details: 'Подробнее о ВНЖ',
  },
};
