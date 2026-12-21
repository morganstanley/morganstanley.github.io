import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import { usePluginData } from '@docusaurus/useGlobalData';
import ContributeHero from '@site/content/contribute-hero.mdx';

// Lists every Contribute page with links to its sections.
export default function ContributeIndex() {
  const [version] = usePluginData('docs-index').default;
  return (
    <Layout title="Contribute" description="How to contribute to Morgan Stanley open source projects">
      <main className="container ms-page docs-main">
        <MDXContent>
          <ContributeHero />
        </MDXContent>
        {version.docs.map((doc) => (
          <article className="toc-entry" key={doc.permalink}>
            <h3>
              <Link to={doc.permalink}>{doc.title}</Link>
            </h3>
            {doc.headings.length > 0 && (
              <ul>
                {doc.headings.map((h) => (
                  <li key={h.id}>
                    <Link to={`${doc.permalink}#${h.id}`}>{h.text}</Link>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </main>
    </Layout>
  );
}
