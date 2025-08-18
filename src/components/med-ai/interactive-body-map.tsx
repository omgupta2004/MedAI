
"use client";

import { cn } from "@/lib/utils";
import React from "react";

const bodyParts = {
  head: {
    name: "Head",
    path: "M100,10 a40,40 0 1,0 0,80 a40,40 0 1,0 0,-80",
    transform: "translate(50, 20)",
  },
  chest: {
    name: "Chest",
    path: "M90,90 h70 l-10,70 h-50 z",
    transform: "translate(50, 20)",
  },
  abdomen: {
    name: "Abdomen",
    path: "M80,160 h90 v60 h-90 z",
    transform: "translate(50, 20)",
  },
  "left-arm": {
    name: "Left Arm",
    path: "M90,90 l-40,10 v100 l40,-10 z",
    transform: "translate(50, 20)",
  },
  "right-arm": {
    name: "Right Arm",
    path: "M160,90 l40,10 v100 l-40,-10 z",
    transform: "translate(50, 20)",
  },
  "left-leg": {
    name: "Left Leg",
    path: "M80,220 h40 v120 h-40 z",
    transform: "translate(50, 20)",
  },
  "right-leg": {
    name: "Right Leg",
    path: "M130,220 h40 v120 h-40 z",
    transform: "translate(50, 20)",
  },
};

type BodyPartId = keyof typeof bodyParts;

interface InteractiveBodyMapProps {
  selectedParts: string[];
  onBodyPartChange: (parts: string[]) => void;
}

export function InteractiveBodyMap({ selectedParts, onBodyPartChange }: InteractiveBodyMapProps) {
  const handlePartClick = (partId: BodyPartId) => {
    const partName = bodyParts[partId].name;
    const newSelectedParts = selectedParts.includes(partName)
      ? selectedParts.filter((p) => p !== partName)
      : [...selectedParts, partName];
    onBodyPartChange(newSelectedParts);
  };

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 300 400"
        className="max-w-xs"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g>
          {Object.entries(bodyParts).map(([id, { path, transform }]) => (
            <path
              key={id}
              d={path}
              transform={transform}
              className={cn(
                "cursor-pointer stroke-primary stroke-2 transition-colors duration-200",
                selectedParts.includes(bodyParts[id as BodyPartId].name)
                  ? "fill-primary/50"
                  : "fill-primary/10 hover:fill-primary/30"
              )}
              onClick={() => handlePartClick(id as BodyPartId)}
            />
          ))}
        </g>
      </svg>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="font-semibold">Selected Areas:</span>
        {selectedParts.length > 0 ? (
          selectedParts.map((part) => (
            <span key={part} className="px-2 py-1 bg-primary/20 text-primary rounded-md text-sm">
              {part}
            </span>
          ))
        ) : (
          <span className="text-muted-foreground text-sm">None</span>
        )}
      </div>
    </div>
  );
}
