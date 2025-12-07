"use client";

import React, { useState } from "react";

export default function ExerciseCard({
  exercise,
  onGenerateImage,
}: {
  exercise: any;
  onGenerateImage: (q: string) => void;
}) {
  const [loading, setLoading] = useState(false);

  const handleImage = async () => {
    setLoading(true);
    try {
      // call `/api/image` which will proxy to your image provider
      const res = await fetch("/api/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: exercise.name }),
      });
      const json = await res.json();
      // json.url should be an image url or base64
      onGenerateImage(json.url || json.base64 || null);
    } catch (e) {
      alert("Image generation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleTTS = async () => {
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `${exercise.name}. ${exercise.description || ""}`,
        }),
      });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.play();
    } catch (e) {
      alert("TTS failed");
    }
  };

  return (
    <div className="flex items-start gap-3 border p-2 rounded">
      <div className="flex-1">
        <div className="font-medium">
          {exercise.name}{" "}
          <span className="text-sm text-slate-500">
            ({exercise.reps || exercise.duration})
          </span>
        </div>
        <div className="text-sm">{exercise.description}</div>
      </div>
      <div className="flex gap-2">
        <button
          className="px-2 py-1 border rounded text-sm"
          onClick={handleTTS}
        >
          Listen
        </button>
        <button
          className="px-2 py-1 bg-gray-100 rounded text-sm"
          onClick={handleImage}
          disabled={loading}
        >
          {loading ? "Generating..." : "Image"}
        </button>
      </div>
    </div>
  );
}
