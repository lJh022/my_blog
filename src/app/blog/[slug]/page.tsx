import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getAllPosts, formatDate } from '@/lib/posts';
import { MDXRemote } from 'next-mdx-remote/rsc';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | My Blog`,
    description: post.description,
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <article className="mx-auto max-w-2xl px-6 py-12">
        <Link
          href="/"
          className="mb-8 inline-flex items-center text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Back to all posts
        </Link>

        <header className="mb-12">
          <time
            dateTime={post.date}
            className="mb-3 block text-sm text-zinc-500"
          >
            {formatDate(post.date)}
          </time>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {post.title}
          </h1>
          {post.description && (
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              {post.description}
            </p>
          )}
        </header>

        <div className="prose prose-zinc max-w-none dark:prose-invert">
          <MDXRemote source={post.content} />
        </div>
      </article>
    </div>
  );
}
