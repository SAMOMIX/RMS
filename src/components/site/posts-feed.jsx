import Image from "next/image";
import { formatFrenchDate } from "@/lib/utils";

export function PostsFeed({ posts }) {
  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <article key={post._id || post.title} className="panel overflow-hidden">
          <div className="grid md:grid-cols-[0.95fr_1.05fr]">
            <div className="relative min-h-[280px]">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-[#5d82a7]">{formatFrenchDate(post.publishedAt)}</p>
              <h3 className="mt-4 text-2xl font-semibold text-black">{post.title}</h3>
              <p className="mt-4 text-sm leading-7 text-black">{post.excerpt}</p>
              <p className="mt-5 text-sm leading-7 text-black">{post.body}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
