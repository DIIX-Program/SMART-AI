"use client";
import { useState } from "react";

export default function ResumeForm() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  async function handleGenerate() {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: input }),
    });

    const data = await res.json();
    setResult(data.resume || "Error generating resume.");
  }

  return (
    <div className="flex flex-col gap-4 p-6">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="border p-2 rounded-md"
        rows={6}
        placeholder="Nhập thông tin, ví dụ: kỹ năng, kinh nghiệm..."
      />
      <button
        onClick={handleGenerate}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Tạo CV
      </button>
      {result && (
        <div className="bg-gray-100 p-3 rounded-md mt-4 whitespace-pre-wrap">
          {result}
        </div>
      )}
    </div>
  );
}
