// src/graphql/client.ts
import type { Post, Mood } from "../schema/post.schema";

interface CreatePostInput {
  nickname: string;
  content: string;
  mood: Mood;
}

type SubscriptionCallback = (post: Post) => void;

class FakeGraphQLClient {
  private subscribers: SubscriptionCallback[] = [];

  async mutate(query: string, variables: CreatePostInput) {
    const newPost: Post = {
      id: crypto.randomUUID(),
      ...variables,
      createdAt: new Date().toISOString(),
    };

    // 模拟服务器延迟
    setTimeout(() => {
      // 通知所有订阅者
      this.subscribers.forEach((callback) => {
        callback(newPost);
      });
    }, 200);

    return newPost;
  }

  subscribe(callback: SubscriptionCallback) {
    this.subscribers.push(callback);

    // 返回取消订阅函数
    return () => {
      this.subscribers = this.subscribers.filter((cb) => cb !== callback);
    };
  }
}

export const graphqlClient = new FakeGraphQLClient();
