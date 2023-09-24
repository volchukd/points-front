import { Meta, StoryObj } from '@storybook/react';

import { ResidencePermit } from '@/components/UI/organisms/Country/ResidencePermit';

const meta: Meta<typeof ResidencePermit> = {
  title: 'organisms/country/ResidencePermit',
  component: ResidencePermit,
};

export default meta;

type Story = StoryObj<typeof ResidencePermit>;

export const Default: Story = {};
