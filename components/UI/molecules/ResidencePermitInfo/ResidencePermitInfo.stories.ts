import { StoryObj, Meta } from '@storybook/react';

import { ResidencePermitInfo } from '@/components/UI/molecules/ResidencePermitInfo/ResidencePermitInfo';

const meta: Meta<typeof ResidencePermitInfo> = {
  title: 'Molecules/ResidencePermitInfo',
  component: ResidencePermitInfo,
};

export default meta;

type Story = StoryObj<typeof ResidencePermitInfo>;

export const Default: Story = {
  args: {
    description: 'Удаленный доход от $1200',
    hasIcon: false,
  },
};
