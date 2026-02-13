// src/components/PostList.tsx
import { useEffect } from "react";
import { usePostStore } from "../store/post.store";
import { appsyncClient } from "../graphql/appsyncClient";
import { ON_CREATE_POST } from "../graphql/operations";
import PostCard from "./PostCard";
import type { Post } from "../schema/post.schema";

type OnCreatePostData = {
  onCreatePost: Post;
};

export default function PostList() {
  const posts = usePostStore((s) => s.posts);
  const addPost = usePostStore((s) => s.addPost);

  useEffect(() => {
    const sub = appsyncClient
      .subscribe<OnCreatePostData>({
        query: ON_CREATE_POST,
      })
      .subscribe({
        next: ({ data }) => {
          if (!data?.onCreatePost) return;
          addPost(data.onCreatePost);
        },
        error: console.error,
      });

    return () => sub.unsubscribe();
  }, [addPost]);

  return (
    <div className="min-h-screen bg-neutral-100 flex justify-center py-10">
      <div className="w-full max-w-md space-y-4 px-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
