import React from 'react';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import HeroContent from '@site/content/hero.mdx';
import FeaturedProjects from '@site/content/featured-projects.mdx';
import Partnerships from '@site/content/partnerships.mdx';

// The homepage is assembled from MDX blocks in content/, as in the Gatsby site.
export default function Home() {
  return (
    <Layout title="Home" description="Morgan Stanley Open Source Software">
      <main className="container ms-page home-main">
        <MDXContent>
          <HeroContent />
          <FeaturedProjects />
          <Partnerships />
        </MDXContent>
      </main>
    </Layout>
  );
}
