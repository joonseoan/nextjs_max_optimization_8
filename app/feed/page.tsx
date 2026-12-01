import Posts from '@/components/posts';
import { getPosts, PostData } from '@/lib/posts';
import { Metadata } from 'next';

export type Config = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined}>
}

// [Dynamic metadata - use a function]
// should be `async` function. must be exported.
// must name `generateMetadata`
export async function generateMetadata(config: Config): Promise<Metadata> {
  // 1) any data
  const posts = await getPosts();

  return {
    title: `Browse all our ${posts.length} posts.`,
    description: `Browse all our posts.`
  }
  

  // 2) For the dynamic page with id or slug
  // const { slug } = await config.params;
  // return { title: `Post ${slug}` };
}

// static
// export const metadata = {
//   title: 'All Posts',
//   description: 'Browse all our posts.',
// }

export default async function FeedPage() {
  const posts = await getPosts() as PostData[];
  return (
    <>
      <h1>All posts by all users</h1>
      <Posts posts={posts} />
    </>
  );
}
