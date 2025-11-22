import type { MoodEntry } from "./schema";
import { MoodEntrySchema } from "./schema";

const STORAGE_KEY = "mood-tracker-entries";

export const loadEntries = (): MoodEntry[] => {
  if (typeof window === "undefined") return [];

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];

    const parsed = JSON.parse(data);
    return parsed.map((entry: unknown) => MoodEntrySchema.parse(entry));
  } catch (error) {
    console.error("Error loading entries:", error);
    return [];
  }
};

export const saveEntries = (entries: MoodEntry[]): void => {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error("Error saving entries:", error);
  }
};

export const exportEntries = (entries: MoodEntry[]): void => {
  const dataStr = JSON.stringify(entries, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `mood-tracker-${new Date().toISOString().split("T")[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
};
