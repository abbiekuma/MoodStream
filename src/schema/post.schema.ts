// src/schema/post.schema.ts
/**
 * limited text to 140 words
 * limited mood selection
 * API will be tested
 */

import { z } from "zod";

/*
Define an enum schema for mood.
The value must be one of the specified strings.
*/
export const MoodEnum = z.enum(["happy", "sad", "calm", "angry"]);

/*
Define a schema for a Post object.
This describes the required structure and validation rules.
*/
export const PostSchema = z.object({
  id: z.string(),
  nickname: z.string().min(1),
  content: z.string().min(1).max(140),
  mood: MoodEnum,
  createdAt: z.string(),
});

export type Post = z.infer<typeof PostSchema>;
export type Mood = z.infer<typeof MoodEnum>;
