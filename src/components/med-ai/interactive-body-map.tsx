
"use client";

import { cn } from "@/lib/utils";
import React from "react";

const bodyParts = {
    head: {
      name: "Head",
      path: "M150 72.5 C 133.4 72.5, 120, 59.1, 120, 42.5 S 133.4, 12.5, 150, 12.5 S 180, 25.9, 180, 42.5 S 166.6, 72.5, 150, 72.5 Z",
    },
    chest: {
      name: "Chest",
      path: "M150 82.5 C 128.7 82.5, 111.3, 93.1, 100.1, 109.4 L 84.4, 134.4 C 82.3, 137.9, 82.3, 142.1, 84.4, 145.6 L 100.1, 170.6 C 111.3, 186.9, 128.7, 197.5, 150, 197.5 C 171.3, 197.5, 188.7, 186.9, 199.9, 170.6 L 215.6, 145.6 C 217.7, 142.1, 217.7, 137.9, 215.6, 134.4 L 199.9, 109.4 C 188.7, 93.1, 171.3, 82.5, 150, 82.5 Z",
    },
    "left-arm": {
      name: "Left Arm",
      path: "M79.5,115.1l-24.2,7.3c-4.5,1.4-7.5,5.6-7.5,10.4v106.3c0,4.8,3,9.1,7.5,10.4l24.2,7.3c2.7,0.8,5.4-0.3,7-2.6V117.7 C86.5,115.4,82.2,114.3,79.5,115.1z",
    },
    "right-arm": {
      name: "Right Arm",
      path: "M220.5,115.1l24.2,7.3c4.5,1.4,7.5,5.6,7.5,10.4v106.3c0,4.8-3,9.1-7.5,10.4l-24.2,7.3c-2.7,0.8-5.4-0.3-7-2.6V117.7 C213.5,115.4,217.8,114.3,220.5,115.1z",
    },
    abdomen: {
      name: "Abdomen",
      path: "M150,202.5c-20.3,0-38.3,9.4-49.8,24.2l-1.5,2.6v50.2c0,3.1,2.5,5.6,5.6,5.6h91.3c3.1,0,5.6-2.5,5.6-5.6v-50.2l-1.5-2.6 C188.3,211.9,170.3,202.5,150,202.5z",
    },
    "left-leg": {
      name: "Left Leg",
      path: "M144.4,285.1h-33.8c-3.1,0-5.6,2.5-5.6,5.6v108.8c0,3.1,2.5,5.6,5.6,5.6h33.8c3.1,0,5.6-2.5,5.6-5.6v-108.8 C150,287.6,147.5,285.1,144.4,285.1z",
    },
    "right-leg": {
      name: "Right Leg",
      path: "M189.4,285.1h-33.8c-3.1,0-5.6,2.5-5.6,5.6v108.8c0,3.1,2.5,5.6,5.6,5.6h33.8c3.1,0,5.6-2.5,5.6-5.6v-108.8 C195,287.6,192.5,285.1,189.4,285.1z",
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
        viewBox="0 0 300 420"
        className="max-w-xs"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g>
          {Object.entries(bodyParts).map(([id, { path }]) => (
            <path
              key={id}
              d={path}
              className={cn(
                "cursor-pointer stroke-primary stroke-2 transition-colors duration-200 fill-opacity-20",
                selectedParts.includes(bodyParts[id as BodyPartId].name)
                  ? "fill-primary/50"
                  : "fill-primary/10 hover:fill-primary/30"
              )}
              onClick={() => handlePartClick(id as BodyPartId)}
            />
          ))}
        </g>
      </svg>
      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        <span className="font-semibold text-sm">Selected Areas:</span>
        {selectedParts.length > 0 ? (
          selectedParts.map((part) => (
            <span key={part} className="px-2 py-1 bg-primary/20 text-primary-foreground rounded-md text-xs">
              {part}
            </span>
          ))
        ) : (
          <span className="text-muted-foreground text-sm">None (click on the body)</span>
        )}
      </div>
    </div>
  );
}
