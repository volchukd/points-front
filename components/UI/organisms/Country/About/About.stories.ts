import { StoryObj, Meta } from '@storybook/react';

import { About } from '@/components/UI/organisms/Country/About';

const meta: Meta<typeof About> = {
  title: 'organisms/country/About',
  component: About,
};

export default meta;

type Story = StoryObj<typeof About>;

export const Default: Story = {};
