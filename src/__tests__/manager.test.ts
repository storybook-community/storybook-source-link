import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { add, register, useParameter } = vi.hoisted(() => ({
  add: vi.fn(),
  register: vi.fn((_id: string, callback: () => void) => callback()),
  useParameter: vi.fn(),
}));

vi.mock('storybook/manager-api', () => ({
  addons: { add, register },
  types: { TOOL: 'tool' },
  useParameter,
}));

import { ADDON_ID, PARAM_KEY, PREFIX_PARAM_KEY, TOOL_ID } from '../constants';
import { SourceLinkButton } from '../SourceLinkButton';
import { Tool } from '../Tool';

type ToolConfig = {
  type: string;
  title: string;
  match: (options: { viewMode?: string }) => boolean;
  render: unknown;
};

const toolConfig = () => add.mock.calls[0]![1] as ToolConfig;

describe('manager', () => {
  beforeEach(async () => {
    vi.resetModules();
    add.mockClear();
    register.mockClear();
    await import('../manager');
  });

  it('registers the addon and adds the tool to the toolbar', () => {
    expect(register).toHaveBeenCalledExactlyOnceWith(
      ADDON_ID,
      expect.any(Function),
    );
    expect(add).toHaveBeenCalledExactlyOnceWith(TOOL_ID, {
      type: 'tool',
      title: 'Source Link',
      match: expect.any(Function),
      render: expect.anything(),
    });
  });

  it.each([
    ['story', true],
    ['docs', true],
    ['settings', false],
    ['storybook', false],
    [undefined, false],
  ])('shows the tool in view mode %s: %s', (viewMode, expected) => {
    expect(toolConfig().match({ viewMode })).toBe(expected);
  });
});

describe('Tool', () => {
  // Tool is memo(SourceLinkTool); call the inner function to see what it renders.
  const render = (Tool as unknown as { type: () => ReactElement }).type;

  it('joins the prefix and link parameters', () => {
    useParameter.mockImplementation((key: string) =>
      key === PREFIX_PARAM_KEY ? 'https://example.com/' : 'src/Tool.tsx',
    );
    const element = render();
    expect(useParameter).toHaveBeenCalledWith(PARAM_KEY, null);
    expect(useParameter).toHaveBeenCalledWith(PREFIX_PARAM_KEY, null);
    expect(element.type).toBe(SourceLinkButton);
    expect(element.props).toEqual({ link: 'https://example.com/src/Tool.tsx' });
  });

  it('passes no link when the link parameter is not set', () => {
    useParameter.mockImplementation((key: string) =>
      key === PREFIX_PARAM_KEY ? 'https://example.com/' : null,
    );
    expect(render().props).toEqual({ link: null });
  });
});
