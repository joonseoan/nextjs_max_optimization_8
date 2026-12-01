import logo from '@/assets/logo.png';
import Link from 'next/link';
import Image from 'next/image';

// console.log('logo: ', logo)

export default function Header() {
  return (
    <header id="main-header">
      <Link href="/">
        {/*
          Even though NextJS performs the best image management through
          the size information, there is a case that it still needs better
          information when the original image size is too bit or too small. 

          In this development scenario, we need to overrides value.
        */}
        {/* <Image
          src={logo}
          alt="phone logo"
          loading='eager'
          // [IMPORTANT]
          // the width and height props do not control the rendered size
          // of the image on the page. They are used to set
          // the image's intrinsic aspect ratio, which helps
          // the browser reserve the correct amount of space and prevents
          // layout shift while the image loads .

          // To change the rendered image in the browser.
          // style={{ objectFit: 'fill' }}

          // overriding the props (workaround)
          // It is not recommended, BTW.
          // width={100}
          // height={100}
          // overriding the sizes prop (better way)
          // sizes="30vw"
        /> */}
        {/*
          [Image Optimization implementing NextJS Image]
          1. From the local
          The image from the local, it is an object here
          with `src` property.

          logo:  {
            src: '/_next/static/media/logo.3ole46vv3cljx.png',
            width: 600,
            height: 600,
            blurWidth: 8,
            blurHeight: 8,
            blurDataURL: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABE0lEQVR42gEIAff+AP///wD+/v8I+/n8TPTx+ZXo4O+h4dnrg9rR5Vf6+vwHAP7+/gn05O995tHm7MG12P+agrX/qIq4/c/A27X39vocAPr4/EfSxODsp5LD/4NyrP+AeLL/inez/5RyqPnXyuBxAPby+YWtosn+jmai/4eUvf+ApMb/e3Sr/4Fnpf/ZzOmuAObh7oCkibb9o2Gd/6Nxp/+FgLD/aVWV/66czf7u6PibAMCuyneCV5j9kGyp/6lqo/90UJH/gnCu/8q+4Of18vpFANvX4zSUdaO6glKR+mxQj/2Zi7j6zbXa6uji8mb+/v8GAP7+/wHq6vAao5a3h5uUtZHi3e1d6+byRfz7/Qf///8AJFO6ErR7decAAAAASUVORK5CYII='
          }

          So, in this case, we need to use `logo` itself because it has `width` and `height` information
          as required in NextJS to avoid the layout shift.

          Also, nextJS Image has `srcset` to be done to make an effect
          on different density in terms of the different screen sizes and images.
        */}
        <Image
          src={logo}
          alt="Mobile phone with the posts feed on it"
          // loading the image immediately
          // [IMPORTANT] If the image is exposed right after the loading,
          // it should be `eager`.
          // loading="eager"
          // loading the image as required.
          // loading="lazy"

          // `priority` -> 'preload decides whether or not NextJS preloads the image
          // priority/preload
          // The reason priority is needed is that loading="eager"
          // only solves the problem of "not lazy loading,"
          // but it cannot solve the problem of "being discovered as early
          // as possible." In Next.js, priority/preload (and preload in newer versions)
          // is designed for the LCP (Largest Contentful Paint) image,
          // with the core goal of preloading to let the browser start
          // downloading the image before it even parses the <img> tag.
          // Hence, preload` is set, then, we do not need to set `loading` prop.
          preload
        />
        {/*
          Use `logo.src` property <img />
          <img src={logo.src} alt="Mobile phone with posts feed on it" />
        */}
      </Link>
      <nav>
        <ul>
          <li>
            <Link href="/feed">Feed</Link>
          </li>
          <li>
            <Link className='cta-link' href="/new-post">New Post</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
