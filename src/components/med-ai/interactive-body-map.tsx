
"use client";

import { cn } from "@/lib/utils";
import React from "react";

const bodyParts = {
    head: {
      name: "Head",
      path: "M149.9,74.5c-16.1,0-29.2-13.1-29.2-29.2S133.8,16,149.9,16s29.2,13.1,29.2,29.2S166,74.5,149.9,74.5z",
    },
    chest: {
      name: "Chest",
      path: "M150,82.3c-20.3,0-38.3,9.4-49.8,24.2l-20.7,35.8c-2.3,4-2.3,8.8,0,12.8l20.7,35.8c11.5,14.8,29.5,24.2,49.8,24.2 s38.3-9.4,49.8-24.2l20.7-35.8c2.3-4,2.3-8.8,0-12.8l-20.7-35.8C188.3,91.7,170.3,82.3,150,82.3z",
    },
    "left-arm": {
      name: "Left Arm",
      path: "M79.5,109.1l-24.2,7.3c-4.5,1.4-7.5,5.6-7.5,10.4v106.3c0,4.8,3,9.1,7.5,10.4l24.2,7.3c2.7,0.8,5.4-0.3,7-2.6V111.7 C86.5,109.4,82.2,108.3,79.5,109.1z",
    },
    "right-arm": {
      name: "Right Arm",
      path: "M220.5,109.1l24.2,7.3c4.5,1.4,7.5,5.6,7.5,10.4v106.3c0,4.8-3,9.1-7.5,10.4l-24.2,7.3c-2.7,0.8-5.4-0.3-7-2.6V111.7 C213.5,109.4,217.8,108.3,220.5,109.1z",
    },
    abdomen: {
      name: "Abdomen",
      path: "M150,217.5c-20.3,0-38.3,9.4-49.8,24.2l-1.5,2.6v50.2c0,3.1,2.5,5.6,5.6,5.6h91.3c3.1,0,5.6-2.5,5.6-5.6v-50.2l-1.5-2.6 C188.3,226.9,170.3,217.5,150,217.5z",
    },
    "left-leg": {
      name: "Left Leg",
      path: "M144.4,300.1h-33.8c-3.1,0-5.6,2.5-5.6,5.6v88.8c0,3.1,2.5,5.6,5.6,5.6h33.8c3.1,0,5.6-2.5,5.6-5.6v-88.8 C150,302.6,147.5,300.1,144.4,300.1z",
    },
    "right-leg": {
      name: "Right Leg",
      path: "M189.4,300.1h-33.8c-3.1,0-5.6,2.5-5.6,5.6v88.8c0,3.1,2.5,5.6,5.6,5.6h33.8c3.1,0,5.6-2.5,5.6-5.6v-88.8 C195,302.6,192.5,300.1,189.4,300.1z",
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
