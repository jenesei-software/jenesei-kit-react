import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../.storybook-stories/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-links', '@storybook/addon-docs'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
typescript: {
    // Do not switch to 'react-docgen-typescript' here.
    // This project uses TypeScript 7, whose JS surface has no ts.sys, and
    // Storybook 10 resolves the tsconfig through ts.sys.fileExists.
    // With 'react-docgen-typescript' the build dies with
    // "Cannot read properties of undefined (reading 'fileExists')".
    reactDocgen: 'react-docgen',
  },
  staticDirs: ['../.storybook-public'],
  managerHead: (head) => ` 
    ${head}
    <link rel="shortcut icon" href="icons/icon-64x64-favicon.ico" />
    <link
        rel="icon"
        type="image/png"
        sizes="64x64"
        href="icons/icon-64x64-favicon.ico"
    />
    <link rel="apple-touch-icon" sizes="180x180" href="icons/icon-180x180.png" />
    <link rel="manifest" href="manifest.webmanifest" />
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
    />
  `,
};
export default config;
