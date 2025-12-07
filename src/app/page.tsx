"use client";

import { useState } from "react";
import PlanView from "./components/Planview";
import UserForm from "./components/UseForm";

export default function Home() {
  const [planData, setPlanData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">AI Fitness Coach</h1>
      <p className="text-muted">
        Personalized workout & diet plans powered by an LLM.
      </p>

      <UserForm
        onGenerate={async (form) => {
          setLoading(true);
          try {
            const res = await fetch("/api/generate-plan", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(form),
            });
            const json = await res.json();
            setPlanData(json);
          } catch (e) {
            alert("Error generating plan: " + String(e));
          } finally {
            setLoading(false);
          }
        }}
        loading={loading}
      />

      {planData && <PlanView plan={planData} />}
    </div>
  );
}
