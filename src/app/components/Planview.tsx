import React, { useState } from "react";
import ExerciseCard from "./ExerciseCard";

export default function PlanView({ plan }: { plan: any }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="bg-white p-4 rounded shadow space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Generated Plan</h2>
          <div className="text-sm text-slate-500 dark:text-slate-400">
            Tailored for: {plan?.name}
          </div>
        </div>
        <div className="flex gap-2">
          {/* <ExportPdfButton targetId="plan-content" /> */}
        </div>
      </div>

      <div id="plan-content" className="space-y-6">
        <section>
          <h3 className="font-bold">Workout Plan</h3>
          <div className="grid md:grid-cols-2 gap-3">
            {plan.workout?.map((day: any, idx: number) => (
              <div key={idx} className="p-3 border rounded">
                <div className="font-semibold">{day.day}</div>
                <div className="text-sm">{day.summary}</div>
                <div className="mt-2 space-y-2">
                  {day.exercises.map((ex: any, i: number) => (
                    <ExerciseCard
                      key={i}
                      exercise={ex}
                      onGenerateImage={(q: any) => setSelectedImage(q)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-bold">Diet Plan</h3>
          <div className="grid md:grid-cols-2 gap-3">
            {plan.diet?.map((meal: any, idx: number) => (
              <div key={idx} className="p-3 border rounded">
                <div className="font-semibold">{meal.meal}</div>
                <div className="text-sm">{meal.items}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-bold">Tips & Motivation</h3>
          <div className="p-3 border rounded">
            <div>{plan.tips}</div>
          </div>
        </section>
      </div>
    </div>
  );
}
