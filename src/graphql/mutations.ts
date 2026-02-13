// src/graphql/mutations.ts
export const createPostMutation = `
  mutation CreatePost($nickname: String!, $content: String!, $mood: Mood!) {
    createPost(nickname: $nickname, content: $content, mood: $mood) {
      id
      nickname
      content
      mood
      createdAt
    }
  }
`;
