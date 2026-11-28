import { expect, within } from 'storybook/test';
import { getLink } from '../../SourceLinkButton';
import { PARAM_KEY, PREFIX_PARAM_KEY } from '../../constants';

// The manager tool reads the same merged story parameters (preview, component
// and story levels) through useParameter, then joins them with getLink.
export const expectResolvedLink = async ({
  canvasElement,
  parameters,
  args,
}) => {
  const link = getLink(parameters[PREFIX_PARAM_KEY], parameters[PARAM_KEY]);
  await expect(link ?? '').toBe(args.expectedLink);

  const canvas = within(canvasElement);
  await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent(
    args.title,
  );
};
