import React, { memo } from 'react';
import { useParameter } from 'storybook/manager-api';

import { PARAM_KEY, PREFIX_PARAM_KEY } from './constants';
import { getLink, SourceLinkButton } from './SourceLinkButton';

export { getLink };

export const Tool = memo(function SourceLinkTool() {
  const param_link = useParameter<string | null>(PARAM_KEY, null);
  const param_prefix = useParameter<string | null>(PREFIX_PARAM_KEY, null);
  return <SourceLinkButton link={getLink(param_prefix, param_link)} />;
});
