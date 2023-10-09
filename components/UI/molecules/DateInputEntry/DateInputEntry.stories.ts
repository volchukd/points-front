import { StoryObj, Meta } from '@storybook/react';

import { DateInputEntry } from './DateInputEntry';

const meta: Meta<typeof DateInputEntry> = {
  title: 'molecules/DateInputEntry',
  component: DateInputEntry,
};

export default meta;

type Story = StoryObj<typeof DateInputEntry>;

export const Default: Story = {};
