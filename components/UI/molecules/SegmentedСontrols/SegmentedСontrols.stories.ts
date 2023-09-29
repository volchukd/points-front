import { StoryObj, Meta } from '@storybook/react';

import { SegmentedСontrols } from './SegmentedСontrols';

const meta: Meta<typeof SegmentedСontrols> = {
  title: 'Molecules/SegmentedСontrols',
  component: SegmentedСontrols,
};

export default meta;

type Story = StoryObj<typeof SegmentedСontrols>;

export const Default: Story = {
  args: {
    option1Text: 'Active',
    option2Text: 'Disable',
  },
};
