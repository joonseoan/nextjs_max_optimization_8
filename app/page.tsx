import { Suspense } from 'react';

import Posts from '@/components/posts';
import { getPosts, PostData } from '@/lib/posts';

// [static metadata]
// must use export and `metadata` variable name.
export const metadata = {
  // Determine the page title
  // And also set the title in browser tab.
  // Also, implemented in Google search, for example.
  title: 'Latest Posts',
  // In google research, we can find the title and description.
  // `description` here is for that description.
  description: 'Browse our latest posts.'
}

async function LatestPosts() {
  const latestPosts = await getPosts(2) as PostData[];
  return <Posts posts={latestPosts} />;
}

export default async function Home() {
  return (
    <>
      <h1>Welcome back!</h1>
      <p>Here's what you might've missed.</p>
      <section id="latest-posts">
      <Suspense fallback={<p>Loading recent posts...</p>}>
        <LatestPosts />
      </Suspense>
      </section>
    </>
  );
}
