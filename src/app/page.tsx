"use client";

import MoodSelector from "@/components/mood/mood-selector";
import MoodCalendar from "@/components/mood/mood-calender";
import MoodList from "@/components/mood/mood-list";
import MoodStats from "@/components/mood/mood-stats";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Calendar, List, BarChart3, Download } from "lucide-react";
import { useState, useEffect } from "react";
import { loadEntries, saveEntries, exportEntries } from "@/lib/storage";
import type { MoodEntry, MoodType } from "@/lib/schema";
import { formatDate } from "@/lib/utils";

export default function Home() {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(
    formatDate(new Date())
  );
  const [view, setView] = useState<"calendar" | "list" | "stats">("calendar");
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const loaded = loadEntries();
    setEntries(loaded);
  }, []);

  const handleSaveMood = (mood: MoodType, note: string) => {
    const newEntry: MoodEntry = {
      date: selectedDate,
      mood,
      note: note.trim(),
    };

    const updated = entries.filter((e) => e.date !== selectedDate);
    updated.push(newEntry);
    updated.sort((a, b) => b.date.localeCompare(a.date));

    setEntries(updated);
    saveEntries(updated);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDeleteEntry = (date: string) => {
    const updated = entries.filter((e) => e.date !== date);
    setEntries(updated);
    saveEntries(updated);
  };

  const currentEntry = entries.find((e) => e.date === selectedDate);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-gray-800">
            Daily Mood Tracker
          </h1>
          <p className="text-gray-600">
            Track your emotions and reflect on your day
          </p>
        </div>

        <div className="flex justify-center gap-2 flex-wrap">
          <Button
            variant={view === "calendar" ? "default" : "outline"}
            onClick={() => setView("calendar")}
          >
            <Calendar className="w-4 h-4 mr-2" />
            Calendar
          </Button>
          <Button
            variant={view === "list" ? "default" : "outline"}
            onClick={() => setView("list")}
          >
            <List className="w-4 h-4 mr-2" />
            List
          </Button>
          <Button
            variant={view === "stats" ? "default" : "outline"}
            onClick={() => setView("stats")}
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Stats
          </Button>
          <Button variant="outline" onClick={() => exportEntries(entries)}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>

        {showSuccess && (
          <Alert className="bg-green-50 border-green-200">
            <AlertDescription className="text-green-800">
              Mood saved successfully! ✨
            </AlertDescription>
          </Alert>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <MoodSelector
            selectedDate={selectedDate}
            currentEntry={currentEntry}
            onSave={handleSaveMood}
            onDelete={handleDeleteEntry}
          />

          <div>
            {view === "calendar" && (
              <MoodCalendar
                entries={entries}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
              />
            )}
            {view === "list" && (
              <MoodList
                entries={entries}
                onSelectDate={setSelectedDate}
                onDelete={handleDeleteEntry}
              />
            )}
            {view === "stats" && <MoodStats entries={entries} />}
          </div>
        </div>
      </div>
    </div>
  );
}
