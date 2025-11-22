"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { moodConfigs } from "@/lib/schema";
import type { MoodEntry, MoodType } from "@/lib/schema";

interface MoodStatsProps {
  entries: MoodEntry[];
}

export default function MoodStats({ entries }: MoodStatsProps) {
  const stats: Record<MoodType, number> = {
    happy: 0,
    sad: 0,
    angry: 0,
    tired: 0,
    love: 0,
    calm: 0,
  };

  entries.forEach((entry) => {
    stats[entry.mood]++;
  });

  const total = entries.length;
  const sortedStats = Object.entries(stats)
    .map(([mood, count]) => ({ mood: mood as MoodType, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <Card>
      <CardContent className="p-6 space-y-6">
        <h2 className="text-2xl font-bold">Mood Analytics</h2>

        <Card>
          <CardHeader>
            <CardTitle>Total Entries</CardTitle>
            <CardDescription>Days tracked</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mood Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {sortedStats.map(({ mood, count }) => {
              const config = moodConfigs[mood];
              const percentage =
                total > 0 ? ((count / total) * 100).toFixed(1) : 0;

              return (
                <div key={mood} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{config.emoji}</span>
                      <span className="font-medium">{config.label}</span>
                    </div>
                    <span className="text-sm text-gray-600">
                      {count} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        config.bgColor.split(" ")[0]
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}
