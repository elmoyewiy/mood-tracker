"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2 } from "lucide-react";
import { moodConfigs } from "@/lib/schema";
import type { MoodEntry } from "@/lib/schema";
import { parseDate } from "@/lib/utils";

interface MoodListProps {
  entries: MoodEntry[];
  onSelectDate: (date: string) => void;
  onDelete: (date: string) => void;
}

export default function MoodList({
  entries,
  onSelectDate,
  onDelete,
}: MoodListProps) {
  const sortedEntries = [...entries].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <Card>
      <CardContent className="p-6 space-y-3">
        <h2 className="text-2xl font-bold mb-4">Mood History</h2>
        {sortedEntries.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No mood entries yet. Start tracking today!
          </p>
        ) : (
          sortedEntries.map((entry) => {
            const config = moodConfigs[entry.mood];
            const date = parseDate(entry.date);
            const displayDate = date.toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
              year: "numeric",
            });

            return (
              <Card
                key={entry.date}
                className="hover:shadow-md transition-shadow"
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div
                        className={`p-2 rounded-lg ${
                          config.bgColor.split(" ")[0]
                        }`}
                      >
                        <span className="text-2xl">{config.emoji}</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">{displayDate}</div>
                        <div className={`text-sm ${config.color}`}>
                          {config.label}
                        </div>
                        {entry.note && (
                          <p className="text-sm text-gray-600 mt-2">
                            {entry.note}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSelectDate(entry.date)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(entry.date)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
