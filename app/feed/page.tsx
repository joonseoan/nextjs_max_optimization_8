import Posts from '@/components/posts';
import { getPosts, PostData } from '@/lib/posts';

export default async function FeedPage() {
  const posts = await getPosts() as PostData[];
  return (
    <>
      <h1>All posts by all users</h1>
      <Posts posts={posts} />
    </>
  );
}
