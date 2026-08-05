import type { Metadata } from "next";
import { notFound } from "next/navigation";

const POSTS: Record<string, { title: string; description: string; body: string[] }> = {
  "mp3-vs-wav": {
    title: "MP3 vs WAV: Which audio format should you use?",
    description: "A practical comparison of MP3 and WAV to help you choose the right format.",
    body: [
      "MP3 is a compressed format that trades a small amount of audio fidelity for a much smaller file size, which is why it's the default choice for most listening scenarios.",
      "WAV is uncompressed, preserving the full audio quality at the cost of significantly larger files — better suited to editing and archival than everyday playback.",
      "For most people converting media for personal listening, MP3 at 192 kbps or higher offers a good balance of quality and size.",
    ],
  },
  "choosing-video-resolution": {
    title: "Choosing the right video resolution",
    description: "How to pick between 360p, 480p, 720p, and 1080p based on your needs.",
    body: [
      "Lower resolutions like 360p and 480p produce smaller files and are well suited to slow connections or small screens.",
      "720p is a solid middle ground for most viewing on laptops and phones.",
      "1080p delivers the sharpest picture but results in the largest file size, so it's best reserved for larger screens or when quality matters most.",
    ],
  },
  "understanding-bitrate": {
    title: "Understanding audio bitrate",
    description: "What 128, 192, 256, and 320 kbps mean for your converted audio.",
    body: [
      "Bitrate measures how much data is used per second of audio — higher bitrates generally mean better fidelity and bigger files.",
      "128 kbps is compact and fine for casual listening, while 320 kbps is close to CD quality and best when audio detail matters.",
      "192 or 256 kbps is a common sweet spot for everyday use.",
    ],
  },
};

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(POSTS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">{post.title}</h1>
      <div className="prose prose-slate mt-6 max-w-none dark:prose-invert">
        {post.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
