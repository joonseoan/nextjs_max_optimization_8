import Header from '@/components/header';
import './globals.css';
import { ReactNode } from 'react';

// [IMPORTANT - metadata in layout.ts]
// The metadata here in layout.ts,
// is that this metadata will now be used for all the pages
// that does not their own metadata.

// [IMPORTANT]
// This metadata we set up in the layout will be merged with
// any metadata set up by a page.
// For instance, When both a layout and a page define metadata,
// Next.js does not simply pick one over the other. 
// Instead, it follows a clear rule: metadata is evaluated 
// from the root layout down to the page, and then these metadata 
// objects are "shallowly merged" (shallow merge).


// If this metadata will be fully usd for the page that does not have metadata.
export const metadata = {
  title: 'NextPosts',
  description: 'Browse and share amazing posts.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
