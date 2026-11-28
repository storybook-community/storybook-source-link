import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, spyOn, userEvent, waitFor, within } from 'storybook/test';
import { ThemeProvider, convert, themes } from 'storybook/theming/emotion';

import { SourceLinkButton } from './SourceLinkButton';
import { INFO_LINK } from './constants';

const LINK =
  'https://github.com/storybook-community/storybook-source-link/blob/main/src/Tool.tsx';

const meta = {
  title: 'Addon/SourceLinkButton',
  component: SourceLinkButton,
  // The button is drawn in the manager toolbar, which has a theme; the
  // preview does not, so supply one here.
  decorators: [
    (Story) => (
      <ThemeProvider theme={convert(themes.light)}>
        <Story />
      </ThemeProvider>
    ),
  ],
  beforeEach() {
    const open = spyOn(window, 'open').mockImplementation(() => null);
    return () => open.mockRestore();
  },
} satisfies Meta<typeof SourceLinkButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithLink: Story = {
  args: { link: LINK },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', {
      name: `View Source Repository: ${LINK}`,
    });
    await expect(button).not.toHaveStyle({ opacity: '0.6' });

    await userEvent.click(button);
    await expect(window.open).toHaveBeenCalledTimes(1);
    await expect(window.open).toHaveBeenCalledWith(LINK);
  },
};

export const WithoutLink: Story = {
  args: { link: null },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', {
      name: 'View Source Repository',
    });
    await expect(button).toHaveStyle({ opacity: '0.6' });

    await userEvent.click(button);
    await expect(window.open).not.toHaveBeenCalled();

    // The popover renders in a portal outside the story root.
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(() =>
      expect(
        body.getByText('No repository link set in this story'),
      ).toBeVisible(),
    );
    await expect(body.getByRole('link', { name: 'More Info' })).toHaveAttribute(
      'href',
      INFO_LINK,
    );
  },
};
