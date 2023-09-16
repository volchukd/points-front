import { StoryObj, Meta } from '@storybook/react';

import { MarkdownText } from './MarkdownText';

// const markdownText = `
// # Заголовок 1
// Это абзац текста.

// ## Заголовок 2
// - Элемент списка 1
// - Элемент списка 2
// - Элемент списка 3

// ### Заголовок 3
// 1. Элемент упорядоченного списка 1
// 2. Элемент упорядоченного списка 2
// 3. Элемент упорядоченного списка 3
// `;
const markdownText = `
# Заголовок h1

## Заголовок h2

### Заголовок h3

Нумерованный список:
1. Пункт 1
2. Пункт 2
3. Пункт 3

Ненумерованный список:
- Пункт A
- Пункт B
- Пункт C
`;

const meta: Meta<typeof MarkdownText> = {
  title: 'Atoms/MarkdownText',
  component: MarkdownText,
};

export default meta;

type Story = StoryObj<typeof MarkdownText>;

export const Default: Story = {
  args: {
    markdown: markdownText,
  },
};
