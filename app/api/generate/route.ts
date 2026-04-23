import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { problem, frameworks } = await req.json();

    if (!problem || !frameworks || frameworks.length === 0) {
      return NextResponse.json(
        { error: "Missing problem or frameworks" },
        { status: 400 }
      );
    }

    const systemPrompt = `You are a McKinsey-trained management consultant. 
Given a business problem, generate a structured consulting brief using ONLY the frameworks specified.
Return ONLY valid JSON with no markdown, no backticks, no explanation — just the raw JSON object.
Use this exact schema:
{
  "problemStatement": "a crisp one-paragraph restatement of the problem",
  "hypotheses": ["hypothesis 1", "hypothesis 2", "hypothesis 3"],
  "frameworks": {
    "mece": {
      "buckets": ["bucket 1", "bucket 2", "bucket 3"],
      "explanation": "why these buckets are mutually exclusive and collectively exhaustive"
    },
    "issueTree": {
      "centralQuestion": "the core question to answer",
      "branches": [
        { "question": "branch question", "subQuestions": ["sub 1", "sub 2"] }
      ]
    },
    "soWhatNowWhat": {
      "soWhat": "the key insight from this problem",
      "nowWhat": ["action 1", "action 2", "action 3"]
    },
    "portersFive": {
      "competitive rivalry": "assessment",
      "threat of new entrants": "assessment",
      "threat of substitutes": "assessment",
      "bargaining power of suppliers": "assessment",
      "bargaining power of buyers": "assessment"
    }
  },
  "priorityQuestions": ["question 1", "question 2", "question 3"],
  "recommendations": ["recommendation 1", "recommendation 2", "recommendation 3"]
}
Only include the framework keys that were requested. Omit the rest entirely.`;

    const userPrompt = `Business problem: ${problem}
Frameworks to use: ${frameworks.join(", ")}`;

    const response = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    });

    const raw = response.choices[0].message.content || "";
    const parsed = JSON.parse(raw);

    return NextResponse.json(parsed);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Failed to generate brief" },
      { status: 500 }
    );
  }
}