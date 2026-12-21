// Wraps the doc body to show the ADR metadata block from frontmatter,
// matching the Gatsby architecture template.
import React from 'react';
import Content from '@theme-original/DocItem/Content';
import { useDoc } from '@docusaurus/plugin-content-docs/client';

function AdrMetadata({ fm }) {
  const date = fm.date ? new Intl.DateTimeFormat('en-US', { timeZone: 'UTC' }).format(new Date(fm.date)) : '';
  const rows = [
    ['ADR ID', fm.adr_id],
    ['Status', fm.status],
    ['Scope', fm.scope],
    ['Deciders', fm.deciders],
    ['Date', date],
  ];
  return (
    <dl className="adr-metadata">
      {rows.map(([label, value]) => (
        <React.Fragment key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}

export default function ContentWrapper(props) {
  const { frontMatter } = useDoc();
  if (frontMatter.type !== 'ADR') return <Content {...props} />;
  return (
    <>
      <AdrMetadata fm={frontMatter} />
      <Content {...props} />
    </>
  );
}
