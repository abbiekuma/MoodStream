// src/store/post.store.ts

/**
 * post
 * cannot repeat posting in 5 sec
 * put new post at the front
 */

import { create } from "zustand";
import type { Post } from "../schema/post.schema";

interface PostState {
  posts: Post[];
  lastSubmitTime: number;
  addPost: (post: Post) => void;
  canSubmit: () => boolean;
  markSubmit: () => void;
}
// use Zustand's 'create' function to create a store that conforms to the PostState interface
export const usePostStore = create<PostState>((set, get) => ({
  posts: [],
  lastSubmitTime: 0,

  /// Action: Add a new post to the beginning of the posts array
  addPost: (post) =>
    set((state) => ({
      // 这个 state 是 Zustand 当前 store 的状态对象
      posts: [post, ...state.posts],
    })),

  canSubmit: () => {
    const now = Date.now();
    return now - get().lastSubmitTime > 5000;
  },

  markSubmit: () =>
    set({
      lastSubmitTime: Date.now(),
    }),
}));
