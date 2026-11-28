import React, { memo } from 'react';
import { RepoIcon } from '@storybook/icons';
import { useParameter } from 'storybook/manager-api';
import { Button, Link, PopoverProvider } from 'storybook/internal/components';
import { styled } from 'storybook/theming/emotion';

import { PARAM_KEY, PREFIX_PARAM_KEY, INFO_LINK, TOOL_ID } from './constants';

const Message = styled.div(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  padding: 15,
  maxWidth: 280,
  fontSize: theme.typography.size.s2,
  lineHeight: '18px',
  color: theme.color.defaultText,
  '& strong': {
    fontWeight: theme.typography.weight.bold,
  },
}));

const Tooltip = () => (
  <Message>
    <strong>Source Link</strong>
    <span>No repository link set in this story</span>
    <Link href={INFO_LINK} target="_blank" rel="noopener noreferrer">
      More Info
    </Link>
  </Message>
);

export const getLink = (prefix: string | null, link: string | null) => {
  if (!link) {
    return null;
  }
  if (prefix) {
    link = `${prefix}${link}`;
  }
  return link;
};

export const Tool = memo(function SourceLinkTool() {
  const param_link = useParameter<string | null>(PARAM_KEY, null);
  const param_prefix = useParameter<string | null>(PREFIX_PARAM_KEY, null);
  const link = getLink(param_prefix, param_link);

  return link ? (
    <Button
      key={TOOL_ID}
      variant="ghost"
      padding="small"
      ariaLabel={`View Source Repository: ${link}`}
      onClick={() => {
        window.open(link);
      }}
    >
      <RepoIcon />
    </Button>
  ) : (
    <PopoverProvider
      ariaLabel="Source Link"
      placement="top"
      popover={<Tooltip />}
    >
      <Button
        key={TOOL_ID}
        variant="ghost"
        padding="small"
        ariaLabel="View Source Repository"
        style={{ opacity: 0.6 }}
      >
        <RepoIcon />
      </Button>
    </PopoverProvider>
  );
});
