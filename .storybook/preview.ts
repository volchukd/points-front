import { Preview } from '@storybook/react';

import '../styles/global.css';
import './fonts.css';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'points',
      values: [
        {
          name: 'points',
          value: 'var(--background-space-blue)',
        },
        {
          name: 'white',
          value: 'white',
        },
        {
          name: 'black',
          value: 'black',
        },
      ],
    },
  },
};

export default preview;
