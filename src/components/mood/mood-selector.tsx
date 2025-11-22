"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Trash2 } from "lucide-react";
import { moodConfigs } from "@/lib/schema";
import type { MoodEntry, MoodType } from "@/lib/schema";
import { parseDate } from "@/lib/utils";

interface MoodSelectorProps {
  selectedDate: string;
  currentEntry?: MoodEntry;
  onSave: (mood: MoodType, note: string) => void;
  onDelete: (date: string) => void;
}

export default function MoodSelector({
  selectedDate,
  currentEntry,
  onSave,
  onDelete,
}: MoodSelectorProps) {
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (currentEntry) {
      setSelectedMood(currentEntry.mood);
      setNote(currentEntry.note);
    } else {
      setSelectedMood(null);
      setNote("");
    }
  }, [currentEntry, selectedDate]);

  const handleSave = () => {
    if (selectedMood) {
      onSave(selectedMood, note);
    }
  };

  const displayDate = parseDate(selectedDate).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {currentEntry ? "Edit Mood Entry" : "How are you feeling?"}
        </CardTitle>
        <CardDescription>{displayDate}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {(
            Object.entries(moodConfigs) as [
              MoodType,
              (typeof moodConfigs)[MoodType]
            ][]
          ).map(([mood, config]) => (
            <button
              key={mood}
              onClick={() => setSelectedMood(mood)}
              className={`
                p-4 rounded-lg border-2 transition-all flex flex-col items-center gap-2
                ${
                  selectedMood === mood
                    ? `${config.bgColor} border-current scale-105`
                    : "border-gray-200 hover:border-gray-300"
                }
              `}
            >
              <span className="text-3xl">{config.emoji}</span>
              <span
                className={`text-sm font-medium ${
                  selectedMood === mood ? config.color : "text-gray-600"
                }`}
              >
                {config.label}
              </span>
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Daily Note (Optional)
          </label>
          <Textarea
            placeholder="What happened today? Any thoughts or reflections..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={4}
            className="resize-none"
          />
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleSave}
            disabled={!selectedMood}
            className="flex-1"
          >
            {currentEntry ? "Update Mood" : "Save Mood"}
          </Button>
          {currentEntry && (
            <Button variant="outline" onClick={() => onDelete(selectedDate)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
