import { z } from "zod";

export const MoodTypeSchema = z.enum([
  "happy",
  "sad",
  "angry",
  "tired",
  "love",
  "calm",
]);
export type MoodType = z.infer<typeof MoodTypeSchema>;

export const MoodEntrySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  mood: MoodTypeSchema,
  note: z.string().max(500).default(""),
});

export type MoodEntry = z.infer<typeof MoodEntrySchema>;

export interface MoodConfig {
  label: string;
  color: string;
  bgColor: string;
  emoji: string;
}

export const moodConfigs: Record<MoodType, MoodConfig> = {
  happy: {
    label: "Happy",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100 hover:bg-yellow-200 border-yellow-300",
    emoji: "😀",
  },
  sad: {
    label: "Sad",
    color: "text-blue-600",
    bgColor: "bg-blue-100 hover:bg-blue-200 border-blue-300",
    emoji: "😢",
  },
  angry: {
    label: "Angry",
    color: "text-red-600",
    bgColor: "bg-red-100 hover:bg-red-200 border-red-300",
    emoji: "😡",
  },
  tired: {
    label: "Tired",
    color: "text-indigo-600",
    bgColor: "bg-indigo-100 hover:bg-indigo-200 border-indigo-300",
    emoji: "😴",
  },
  love: {
    label: "Love",
    color: "text-pink-600",
    bgColor: "bg-pink-100 hover:bg-pink-200 border-pink-300",
    emoji: "😍",
  },
  calm: {
    label: "Calm",
    color: "text-green-600",
    bgColor: "bg-green-100 hover:bg-green-200 border-green-300",
    emoji: "😌",
  },
};
