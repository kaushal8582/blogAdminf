import React from "react";
import type { StepperStep } from "./types";
import StepperItem from "./StepperItem";

export default function Stepper({ steps }: { steps: StepperStep[] }) {
  return (
    <div className="py-4 sm:py-6">
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        {steps.map((s, idx) => (
          <StepperItem
            key={s.key}
            state={s.state}
            label={s.label}
            showLine={idx !== steps.length - 1}
            stepNumber={idx + 1}
          />
        ))}
      </div>
    </div>
  );
}
