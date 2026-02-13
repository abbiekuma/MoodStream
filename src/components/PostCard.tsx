//src/components/PostCard.tsx
import type { Post } from "../schema/post.schema";

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-4 transition hover:shadow-md">
      <div className="flex justify-between items-center mb-1">
        <span className="font-semibold text-gray-800">{post.nickname}</span>

        <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 capitalize">
          {post.mood}
        </span>
      </div>

      <p className="text-gray-700 text-sm mb-2">{post.content}</p>

      <span className="text-xs text-gray-400">
        {new Date(post.createdAt).toLocaleTimeString()}
      </span>
    </div>
  );
}
