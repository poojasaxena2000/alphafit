"use client";
import React, { useState } from "react";

type Props = {
  onGenerate: (form: any) => void;
  loading?: boolean;
};

export default function UserForm({ onGenerate, loading }: Props) {
  const [form, setForm] = useState({
    name: "",
    age: 25,
    gender: "Male",
    heightCm: 170,
    weightKg: 70,
    goal: "Weight Loss",
    level: "Beginner",
    location: "Home",
    diet: "Vegetarian",
    medical: "",
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onGenerate(form);
      }}
      className="bg-white shadow p-4 rounded space-y-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input
          className="p-2 border rounded"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="p-2 border rounded"
          type="number"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
        />
        <select
          className="p-2 border rounded"
          value={form.gender}
          onChange={(e) => setForm({ ...form, gender: e.target.value })}
        >
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <input
          className="p-2 border rounded"
          type="number"
          value={form.heightCm}
          onChange={(e) =>
            setForm({ ...form, heightCm: Number(e.target.value) })
          }
          placeholder="Height (cm)"
        />
        <input
          className="p-2 border rounded"
          type="number"
          value={form.weightKg}
          onChange={(e) =>
            setForm({ ...form, weightKg: Number(e.target.value) })
          }
          placeholder="Weight (kg)"
        />
        <select
          className="p-2 border rounded"
          value={form.goal}
          onChange={(e) => setForm({ ...form, goal: e.target.value })}
        >
          <option>Weight Loss</option>
          <option>Muscle Gain</option>
          <option>Maintain</option>
        </select>
        <select
          className="p-2 border rounded"
          value={form.level}
          onChange={(e) => setForm({ ...form, level: e.target.value })}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <select
          className="p-2 border rounded"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        >
          <option>Home</option>
          <option>Gym</option>
          <option>Outdoor</option>
        </select>
        <select
          className="p-2 border rounded"
          value={form.diet}
          onChange={(e) => setForm({ ...form, diet: e.target.value })}
        >
          <option>Vegetarian</option>
          <option>Non-Veg</option>
          <option>Vegan</option>
          <option>Keto</option>
        </select>
        <input
          className="p-2 border rounded"
          placeholder="Medical notes (optional)"
          value={form.medical}
          onChange={(e) => setForm({ ...form, medical: e.target.value })}
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded"
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Plan"}
        </button>
        <button
          type="button"
          className="px-4 py-2 border rounded"
          onClick={() => {
            const demo = {
              name: "Alex",
              age: 28,
              gender: "Male",
              heightCm: 178,
              weightKg: 78,
              goal: "Weight Loss",
              level: "Beginner",
              location: "Home",
              diet: "Non-Veg",
              medical: "",
            };
            setForm(demo);
          }}
        >
          Load Demo
        </button>
      </div>
    </form>
  );
}
