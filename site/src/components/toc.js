import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';

/** Lists the pages of one docs instance, e.g. <Toc directory="architecture" />. */
export function DocList({ docs }) {
  return docs.map((doc) => (
    <article className="toc-entry" key={doc.permalink}>
      <h3>
        <Link to={doc.permalink}>{doc.title}</Link>
      </h3>
      {doc.description ? <p>{doc.description}</p> : null}
    </article>
  ));
}

export default function Toc({ directory = 'default' }) {
  const index = usePluginData('docs-index');
  const versions = index[directory] ?? [];
  const version = versions.find((v) => v.isLast) ?? versions[0];
  return version ? <DocList docs={version.docs} /> : null;
}
