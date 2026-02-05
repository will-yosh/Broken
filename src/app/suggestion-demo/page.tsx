"use client";

import { useState } from "react";
import { SuggestionBar } from "@/components/suggestion-bar";
import { AnimatePresence } from "framer-motion";

// Generate 150 sample suggestions to test three-digit numbers
const sampleSuggestions = Array.from({ length: 150 }, (_, i) => ({
  id: String(i + 1),
  title: i === 0 
    ? "Set first paragraph tone to friendly and approachable for a wider audience including beginners"
    : `Add transition sentence between sections to improve document flow and readability throughout (${i + 1})`,
  description: i === 0
    ? "The forecast shows Friday morning getting the highest rating with the biggest, most powerful swell arriving—waves around 3.5m (11ft) with a 16-second period and nearly 5,700 kJ of wave energy. That's a substantial west swell"
    : "Adding a transition sentence here would help connect the introduction to the main argument, improving the overall flow and readability of the document.",
}));

export default function SuggestionDemoPage() {
  const [showBar, setShowBar] = useState(true);

  return (
    <div className="min-h-screen bg-[#525049] flex items-end justify-center pb-[100px]">
      {/* The suggestion bar */}
      <AnimatePresence>
        {showBar && (
          <SuggestionBar
            suggestions={sampleSuggestions}
            onAccept={(suggestion) => {
              console.log("Accepted:", suggestion);
            }}
            onReject={(suggestion) => {
              console.log("Rejected:", suggestion);
            }}
            onSeeMore={(suggestion) => {
              console.log("See more:", suggestion);
            }}
            onClose={() => {
              setShowBar(false);
              console.log("Closed");
            }}
          />
        )}
      </AnimatePresence>

      {/* Reset button when bar is hidden */}
      {!showBar && (
        <button
          onClick={() => setShowBar(true)}
          className="px-4 py-2 bg-white text-[#1a1917] text-sm font-medium rounded-md hover:bg-[#f7f6f4] transition-colors"
        >
          Show Suggestion Bar
        </button>
      )}
    </div>
  );
}
