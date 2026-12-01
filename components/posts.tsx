"use client";

import { useOptimistic } from 'react';

import { formatDate } from '@/lib/format';
import LikeButton from './like-icon';
import { togglePostLikeStatus } from '@/actions/posts';
import { PostData } from '@/lib/posts';
import Image, { ImageLoaderProps } from 'next/image';

export interface PostProps {
  post: PostData;
  action: (id: number) => Promise<void>
}

// Using Cloudinary.
// Please note once again, it is only when using cloudinary.
// Cloudinary provides options to resize or optimize the image files.
// In NextJS's `Image` component offers `loader` property, a function ``
// that control the image config.

function loadImage(config: ImageLoaderProps) {
  console.log('config: ', config);

  // ImageLoaderProps
  // width, quality, and src

  /**
   Find "/upload" part of the url.
   {
      src: "https://res.cloudinary.com/s4ypnama/image/upload/v1796143170/nextjs-course-mutations/tpegs9bysiefsw2dtbho.png",
      quality: 50,
      width: 2048 
    }
   */

  const [startUrl, endUrl] = config.src.split('/upload');
  // Without width and height control, Cloudinary will send viewport 100.
  // const imageSizeAndQualityTransformation = `w_200,h_150,q_${config.quality}`;
  const imageSizeAndQualityTransformation = `w_200,q_${config.quality}`;

  // requesting the PRE-optimized image size and quality to Cloudinary.
  const fUrl = `${startUrl}/upload/${imageSizeAndQualityTransformation}/${endUrl}`;
  console.log('fUrl: ', fUrl);

  return fUrl;
}

function Post({ post, action }: PostProps) {
  // console.log('post: ', post)


  return (
    <article className="post">
      <div className="post-image">
        {/*
          [Image Optimization implementing NextJS Image]
          2. From the remote or dynamic size change
          `src` property should be object here.
          However, noW `post.image` is string about the url.
          So we need provides `width` and `height` manually (workaround).

          Actually, `fill` is better than `width` and `height`
          `fill` prop actually tells NextJS that "we do not know" the image size
          and then "you should fill up all the given space."
          Therefore, we need set `style` in the ** parent component **.
          Please, note that it has `position: absolute` when we apply `fill` is true
          so that the location depends on the parent component which must have `position: relative`
          Please, set css in global.css


          FYI, for the security reason for the remote image server,
          we need to set `next.config.ts`
        */}
        <Image
          src={post.image || ''}
          // Because we do not kow or guess the size from the network,
          // alternatively, we need to set `fill` to fully fit to the given size.
          fill
          // alternative
          // width={200}
          // height={200}
          alt={post.title}
          // [IMPORTANT]
          // Next.js doesn't know how wide the image will actually
          // render, so it can't generate an optimal srcset.
          // Without sizes, the browser assumes the image spans
          // the full viewport width (100vw) and downloads a much
          // larger image than necessary — exactly the performance problem
          // the warning is telling you to fix.
          // We can simply add width size.
          sizes="8rem"

          // More delicate way
          //   sizes="(max-width: 768px) 100vw, 50vw"
          // └── condition ──┘ └size┘  └fallback┘

          loader={loadImage}
          // We can set this from 0 to 100.
          // [IMPORTANT] the options must be set in `next.config.ts`
          // 📌 Why this is required in Next.js 16
          // From the Image docs' version history and qualities ection:

          // The default changed to qualities: [75] in v16.0.0.
          // The field is required starting with Next.js 16: 
          // "unrestricted access could allow malicious actors to optimize
          // more qualities than you intended."

          // And the error page itself says:
          // "If the quality prop does not match a value in this array,
          // the closest allowed value will be used." 
          // So without the config, your quality={50} was being coerced
          // to 75 anyway — the warning exists to make that explicit
          // rather than silent.
          quality={50}
          loading="eager"
        />
        {/* <img src={post.image} alt={post.title} /> */}
      </div>
      <div className="post-content">
        <header>
          <div>
            <h2>{post.title}</h2>
            <p>
              Shared by {post.userFirstName} on{' '}
              <time dateTime={post.createdAt}>
                {formatDate(post.createdAt as unknown as Date)}
              </time>
            </p>
          </div>
          <div>
            <form
              action={action.bind(null, post.id as number)}
              className={post.isLiked ? 'liked' : ''}
            >
              <LikeButton />
            </form>
          </div>
        </header>
        <p>{post.content}</p>
      </div>
    </article>
  );
}

export default function Posts({ posts }: { posts: PostData[] }) {
  const [optimisticPosts, updateOptimisticPosts] = useOptimistic(posts, (prevPosts, updatedPostId) => {
    const updatedPostIndex = prevPosts.findIndex(post => post.id === updatedPostId);

    if (updatedPostIndex === -1) {
      return prevPosts;
    }

    const updatedPost = { ...prevPosts[updatedPostIndex] };
    updatedPost.likes = (updatedPost.likes as number) + (updatedPost.isLiked ? -1 : 1);
    updatedPost.isLiked = !updatedPost.isLiked;
    const newPosts = [...prevPosts];
    newPosts[updatedPostIndex] = updatedPost;
    return newPosts;
  })

  if (!optimisticPosts || optimisticPosts.length === 0) {
    return <p>There are no posts yet. Maybe start sharing some?</p>;
  }

  async function updatePost(postId: number) {
    updateOptimisticPosts(postId);
    await togglePostLikeStatus(postId);
  }

  return (
    <ul className="posts">
      {optimisticPosts.map((post: PostData) => (
        <li key={post.id}>
          <Post post={post} action={updatePost} />
        </li>
      ))}
    </ul>
  );
}
