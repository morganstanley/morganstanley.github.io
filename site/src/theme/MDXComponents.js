// Registers the Morgan Stanley shortcodes globally, so .mdx content can use
// them without imports, as it did with the Gatsby theme.
import MDXComponents from '@theme-original/MDXComponents';
import Article from '@site/src/components/article';
import ButtonLink from '@site/src/components/button-link';
import CardCollection from '@site/src/components/card-collection';
import * as Cards from '@site/src/components/cards';
import Example from '@site/src/components/example-box';
import Hero from '@site/src/components/hero';
import Section from '@site/src/components/section';
import Toc from '@site/src/components/toc';

export default {
  ...MDXComponents,
  Article,
  ButtonLink,
  CardCollection,
  ...Cards,
  Example,
  Hero,
  Section,
  Toc,
};
