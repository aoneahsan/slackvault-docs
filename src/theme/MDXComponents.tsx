import type { ComponentProps } from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import { relFor } from '@site/plugins/linkPolicy';

type AnchorProps = ComponentProps<'a'>;
const OriginalA = MDXComponents.a as (props: AnchorProps) => React.ReactNode;

/** Markdown links: an absolute link takes its `rel` from the link law; anything inside the site is unchanged. */
function A(props: AnchorProps) {
  const { href } = props;
  if (href && /^https?:\/\//i.test(href)) {
    return <a {...props} target="_blank" rel={relFor(href)} />;
  }
  return <OriginalA {...props} />;
}

export default { ...MDXComponents, a: A };
