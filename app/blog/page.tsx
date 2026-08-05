import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Tips and guides on media formats, quality settings, and getting the most out of the converter.",
  alternates: { canonical: "/blog" },
};

const POSTS = [
  { slug: "mp3-vs-wav", title: "MP3 vs WAV: Which audio format should you use?", excerpt: "A quick comparison of file size, quality, and compatibility." },
  { slug: "choosing-video-resolution", title: "Choosing the right video resolution", excerpt: "How to balance file size against playback quality for your use case." },
  { slug: "understanding-bitrate", title: "Understanding audio bitrate", excerpt: "What 128, 192, 256, and 320 kbps actually mean for sound quality." },
];

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Blog</h1>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="rounded-xl border border-slate-200 p-5 hover:border-brand-600 dark:border-slate-800"
          >
            <h2 className="font-semibold text-slate-800 dark:text-slate-100">{post.title}</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
