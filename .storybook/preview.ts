import type { Preview } from '@storybook/nextjs-vite';
import "../app/globals.css"; // パスが異なる場合は修正してください

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo'
    }
  },
};

export default preview;