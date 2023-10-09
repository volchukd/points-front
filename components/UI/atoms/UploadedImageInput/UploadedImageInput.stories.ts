import { StoryObj, Meta } from '@storybook/react';

import { UploadedImageInput } from './UploadedImageInput';

const meta: Meta<typeof UploadedImageInput> = {
  title: 'Atoms/UploadedImageInput',
  component: UploadedImageInput,
};

export default meta;

type Story = StoryObj<typeof UploadedImageInput>;

export const Default: Story = {
  args: { imageFile: [] },
};
