"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { moodConfigs } from "@/lib/schema";
import type { MoodEntry } from "@/lib/schema";
import { getMonthDays, formatDate } from "@/lib/utils";

interface MoodCalendarProps {
  entries: MoodEntry[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export default function MoodCalendar({
  entries,
  selectedDate,
  onSelectDate,
}: MoodCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthDays = getMonthDays(
    currentMonth.getFullYear(),
    currentMonth.getMonth()
  );
  const firstDayOfWeek = monthDays[0].getDay();
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthName = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const changeMonth = (direction: "prev" | "next") => {
    setCurrentMonth((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() + (direction === "prev" ? -1 : 1));
      return newDate;
    });
  };

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">{monthName}</h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => changeMonth("prev")}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => changeMonth("next")}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center font-semibold text-sm text-gray-600 p-2"
            >
              {day}
            </div>
          ))}

          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} className="p-2" />
          ))}

          {monthDays.map((day) => {
            const dateStr = formatDate(day);
            const entry = entries.find((e) => e.date === dateStr);
            const isToday = dateStr === formatDate(new Date());
            const isSelected = dateStr === selectedDate;

            return (
              <button
                key={dateStr}
                onClick={() => onSelectDate(dateStr)}
                className={`
                  aspect-square p-2 rounded-lg border-2 transition-all relative
                  ${
                    isSelected
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }
                  ${isToday ? "ring-2 ring-blue-400 ring-offset-1" : ""}
                `}
              >
                <div className="text-sm font-medium">{day.getDate()}</div>
                {entry && (
                  <div className="text-2xl absolute bottom-1 right-1">
                    {moodConfigs[entry.mood].emoji}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
