// import { NextResponse } from "next/server";
// import { OpenRouter } from "@openrouter/sdk";

// type Body = {
//   name: string;
//   age: number;
//   gender: string;
//   heightCm: number;
//   weightKg: number;
//   goal: string;
//   level: string;
//   location: string;
//   diet: string;
//   medical?: string;
// };

// export async function POST(req: Request) {
//   const body: Body = await req.json();

//   const prompt = buildPrompt(body);

//   // Initialize OpenRouter
//   const OPENROUTER_KEY = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;
//   if (!OPENROUTER_KEY) {
//     return NextResponse.json(
//       { error: "Missing OPENROUTER_API_KEY" },
//       { status: 500 }
//     );
//   }

//   const openrouter = new OpenRouter({
//     apiKey: OPENROUTER_KEY,
//   });

//   try {
//     // Non-streaming response (easier for JSON output)
//     const response = await openrouter.chat.send({
//       model: "tngtech/deepseek-r1t2-chimera:free",
//       messages: [
//         { role: "system", content: "You are an expert fitness coach." },
//         { role: "user", content: prompt },
//       ],
//       stream: false, // disable streaming for JSON plan
//     });

//     const text =
//       response?.choices?.[0]?.message?.content || JSON.stringify(response);

//     // Attempt parse JSON
//     let plan;
//     try {
//       plan = JSON.parse(text);
//     } catch {
//       plan = fallbackPlanFromText(body, text);
//     }

//     plan.name = body.name || "User";

//     return NextResponse.json(plan);
//   } catch (err: any) {
//     return NextResponse.json({ error: err.message }, { status: 500 });
//   }
// }

// function buildPrompt(b: Body) {
//   return `
// Create a JSON object containing:
// - "workout": array of 5-7 day objects with day name, summary and "exercises" (name, reps/sets/duration, description)
// - "diet": array of meal objects with meal name and items string
// - "tips": short 3-5 bullet tips
// Return only valid JSON. User details: ${JSON.stringify(b)}
//   `;
// }

// function fallbackPlanFromText(b: Body, text: string) {
//   return {
//     workout: [
//       {
//         day: "Day 1",
//         summary: "Full body beginner workout",
//         exercises: [
//           {
//             name: "Bodyweight Squat",
//             reps: "3x12",
//             description: "Stand feet shoulder width...",
//           },
//           {
//             name: "Push-ups (knees)",
//             reps: "3x8",
//             description: "Keep core tight...",
//           },
//         ],
//       },
//     ],
//     diet: [
//       { meal: "Breakfast", items: "Oats with fruits" },
//       { meal: "Lunch", items: "Grilled chicken salad" },
//     ],
//     tips: "Keep hydrated. Sleep 7-8 hrs.",
//     raw: text,
//   };
// }





import { NextResponse } from "next/server";
import { OpenRouter } from "@openrouter/sdk";

type Body = {
  name: string;
  age: number;
  gender: string;
  heightCm: number;
  weightKg: number;
  goal: string;
  level: string;
  location: string;
  diet: string;
  medical?: string;
};

export async function POST(req: Request) {
  const body: Body = await req.json();

  const prompt = buildPrompt(body);

  // Initialize OpenRouter
  const OPENROUTER_KEY = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;
  if (!OPENROUTER_KEY) {
    return NextResponse.json(
      { error: "Missing OPENROUTER_API_KEY" },
      { status: 500 }
    );
  }

  const openrouter = new OpenRouter({
    apiKey: OPENROUTER_KEY,
  });

  try {
    // Non-streaming response
    const response = await openrouter.chat.send({
      model: "tngtech/deepseek-r1t2-chimera:free",
      messages: [
        { role: "system", content: "You are an expert fitness coach." },
        { role: "user", content: prompt },
      ],
      stream: false,
    });

    // --- FIX: Normalize content to always be a string ---
    let rawContent = response?.choices?.[0]?.message?.content;

    const text =
      typeof rawContent === "string"
        ? rawContent
        : JSON.stringify(rawContent || "");

    // Attempt to parse JSON
    let plan;
    try {
      plan = JSON.parse(text);
    } catch {
      plan = fallbackPlanFromText(body, text);
    }

    plan.name = body.name || "User";

    return NextResponse.json(plan);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

function buildPrompt(b: Body) {
  return `
Create a JSON object containing:
- "workout": array of 5-7 day objects with day name, summary and "exercises" (name, reps/sets/duration, description)
- "diet": array of meal objects with meal name and items string
- "tips": short 3-5 bullet tips
Return only valid JSON. User details: ${JSON.stringify(b)}
  `;
}

function fallbackPlanFromText(b: Body, text: string) {
  return {
    workout: [
      {
        day: "Day 1",
        summary: "Full body beginner workout",
        exercises: [
          {
            name: "Bodyweight Squat",
            reps: "3x12",
            description: "Stand feet shoulder width...",
          },
          {
            name: "Push-ups (knees)",
            reps: "3x8",
            description: "Keep core tight...",
          },
        ],
      },
    ],
    diet: [
      { meal: "Breakfast", items: "Oats with fruits" },
      { meal: "Lunch", items: "Grilled chicken salad" },
    ],
    tips: "Keep hydrated. Sleep 7-8 hrs.",
    raw: text,
  };
}
