// src/graphql/operations.ts
import { gql } from "@apollo/client";

export const CREATE_POST = gql`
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

export const ON_CREATE_POST = gql`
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
