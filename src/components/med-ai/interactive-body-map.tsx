import React from 'react';
import { Badge } from '@/components/ui/badge';
import { XIcon } from 'lucide-react';

interface InteractiveBodyMapProps {
  value: string[];
  onChange: (value: string[]) => void;
}

export function InteractiveBodyMap({ value = [], onChange }: InteractiveBodyMapProps) {
  const handlePartClick = (e: React.MouseEvent<SVGPathElement>) => {
    const partName = e.currentTarget.dataset.name;
    if (!partName) return;

    const newSelectedParts = value.includes(partName)
      ? value.filter((p) => p !== partName)
      : [...value, partName];
    
    onChange(newSelectedParts);
  };

  const handleRemovePart = (partName: string) => {
    const newSelectedParts = value.filter((p) => p !== partName);
    onChange(newSelectedParts);
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 items-start">
      <div className="relative w-full md:w-1/2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 250 500"
          className="w-full h-auto"
        >
          <g id="body-parts">
            {/* Head */}
            <path
              id="head"
              data-name="Head"
              d="M125,50 C100,50 80,70 80,95 C80,120 100,140 125,140 C150,140 170,120 170,95 C170,70 150,50 125,50 Z"
              className={`cursor-pointer transition-colors duration-200 ${
                value.includes('Head') ? 'fill-primary' : 'fill-gray-300 hover:fill-primary/50'
              }`}
              onClick={handlePartClick}
            />
            {/* Chest */}
            <path
              id="chest"
              data-name="Chest"
              d="M90,150 h70 v60 h-70 Z"
              className={`cursor-pointer transition-colors duration-200 ${
                value.includes('Chest') ? 'fill-primary' : 'fill-gray-300 hover:fill-primary/50'
              }`}
              onClick={handlePartClick}
            />
            {/* Abdomen */}
            <path
              id="abdomen"
              data-name="Abdomen"
              d="M90,210 h70 v60 h-70 Z"
               className={`cursor-pointer transition-colors duration-200 ${
                value.includes('Abdomen') ? 'fill-primary' : 'fill-gray-300 hover:fill-primary/50'
              }`}
              onClick={handlePartClick}
            />
            {/* Left Arm */}
            <path
              id="left-arm"
              data-name="Left Arm"
              d="M80,150 l-30,10 v100 l30,-10 Z"
               className={`cursor-pointer transition-colors duration-200 ${
                value.includes('Left Arm') ? 'fill-primary' : 'fill-gray-300 hover:fill-primary/50'
              }`}
              onClick={handlePartClick}
            />
            {/* Right Arm */}
            <path
              id="right-arm"
              data-name="Right Arm"
              d="M170,150 l30,10 v100 l-30,-10 Z"
               className={`cursor-pointer transition-colors duration-200 ${
                value.includes('Right Arm') ? 'fill-primary' : 'fill-gray-300 hover:fill-primary/50'
              }`}
              onClick={handlePartClick}
            />
            {/* Left Leg */}
            <path
              id="left-leg"
              data-name="Left Leg"
              d="M90,270 l-20,10 v150 l20,-10 Z"
              className={`cursor-pointer transition-colors duration-200 ${
                value.includes('Left Leg') ? 'fill-primary' : 'fill-gray-300 hover:fill-primary/50'
              }`}
              onClick={handlePartClick}
            />
            {/* Right Leg */}
            <path
              id="right-leg"
              data-name="Right Leg"
              d="M160,270 l20,10 v150 l-20,-10 Z"
              className={`cursor-pointer transition-colors duration-200 ${
                value.includes('Right Leg') ? 'fill-primary' : 'fill-gray-300 hover:fill-primary/50'
              }`}
              onClick={handlePartClick}
            />
          </g>
        </svg>
      </div>
      <div className="w-full md:w-1/2 p-2 min-h-[100px] border rounded-md bg-muted/50">
        <h4 className="font-semibold text-sm mb-2">Selected Areas:</h4>
        <div className="flex flex-wrap gap-2">
          {value.length > 0 ? (
            value.map((part) => (
              <Badge key={part} variant="default" className="flex items-center gap-1">
                {part}
                <button
                  type="button"
                  onClick={() => handleRemovePart(part)}
                  className="rounded-full hover:bg-primary-foreground/20 p-0.5"
                >
                  <XIcon className="h-3 w-3" />
                  <span className="sr-only">Remove {part}</span>
                </button>
              </Badge>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No areas selected.</p>
          )}
        </div>
      </div>
    </div>
  );
}
