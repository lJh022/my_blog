import Link from 'next/link';
import { getAllPosts, formatDate } from '@/lib/posts';

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl px-6 py-20">
        <header className="mb-16">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            My Blog
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Welcome to my personal blog. Here I write about technology, coding, and random thoughts.
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              No posts yet
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Create your first blog post in <code className="rounded bg-zinc-200 px-2 py-1 dark:bg-zinc-800">src/app/blog/posts</code>
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block rounded-lg border border-zinc-200 p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
              >
                <article>
                  <time
                    dateTime={post.date}
                    className="mb-2 block text-sm text-zinc-500 dark:text-zinc-500"
                  >
                    {formatDate(post.date)}
                  </time>
                  <h2 className="mb-2 text-2xl font-semibold text-zinc-900 group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
                    {post.title}
                  </h2>
                  {post.description && (
                    <p className="text-zinc-600 dark:text-zinc-400">
                      {post.description}
                    </p>
                  )}
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
