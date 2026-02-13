// src/components/PostForm.tsx

import { useState } from "react";
import { MoodEnum } from "../schema/post.schema";
import { usePostStore } from "../store/post.store";

import { appsyncClient } from "../graphql/appsyncClient";
import { CREATE_POST } from "../graphql/operations";

import type { Post } from "../schema/post.schema";

type CreatePostMutationData = {
  createPost: Post;
};

type CreatePostMutationVars = {
  nickname: string;
  content: string;
  mood: "happy" | "sad" | "calm" | "angry";
};

export default function PostForm() {
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState<"happy" | "sad" | "calm" | "angry">("happy");

  const { canSubmit, markSubmit, addPost } = usePostStore();

  const handleSubmit = async () => {
    if (!canSubmit()) {
      alert("Please wait 5 seconds before posting again.");
      return;
    }

    if (!content.trim()) return;

    try {
      const result = await appsyncClient.mutate<
        CreatePostMutationData,
        CreatePostMutationVars
      >({
        mutation: CREATE_POST,
        variables: {
          nickname: nickname || "Anonymous",
          content,
          mood,
        },
      });

      const newPost = result.data?.createPost;
      if (newPost) {
        addPost(newPost);
      }

      markSubmit();
      setContent("");
    } catch (err) {
      console.error("Post failed:", err);
    }
  };

  return (
    <div className="bg-gray-50 p-4 rounded-xl shadow-sm space-y-3">
      <input
        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        placeholder="Nickname (optional)"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
      />

      <textarea
        className="w-full border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
        placeholder="How do you feel today?"
        maxLength={140}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div className="flex items-center justify-between">
        <select
          className="border rounded-lg px-2 py-1 text-sm focus:outline-none"
          value={mood}
          onChange={(e) => setMood(e.target.value as any)}
        >
          {MoodEnum.options.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <button
          onClick={handleSubmit}
          className="bg-indigo-500 text-white px-4 py-1 rounded-lg text-sm hover:bg-indigo-600 transition"
        >
          Post
        </button>
      </div>
    </div>
  );
}
