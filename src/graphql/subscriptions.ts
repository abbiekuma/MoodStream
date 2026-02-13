// src/graphql/subscriptions.ts
export const onCreatePostSubscription = `
  subscription OnCreatePost {
    onCreatePost {
      id
      nickname
      content
      mood
      createdAt
    }
  }
`;
