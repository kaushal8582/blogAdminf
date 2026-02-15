import React from "react";
import { Check } from "lucide-react";

export default function StepperItem({
  state,
  label,
  showLine,
  stepNumber,
}: {
  state: "done" | "active" | "todo";
  label: string;
  showLine?: boolean;
  stepNumber?: number;
}) {
  const isDone = state === "done";
  const isActive = state === "active";

  return (
    <div className="flex-1 flex items-center min-w-0">
      <div className="flex flex-col items-center w-full">
        <div
          className={[
            "h-10 w-10 sm:h-11 sm:w-11 rounded-full flex items-center justify-center border shrink-0",
            isDone
              ? "bg-green-500 border-green-500 text-white"
              : isActive
                ? "bg-[#135BEC] border-[#135BEC] text-white"
                : "bg-white border-slate-200 text-slate-400",
          ].join(" ")}
        >
          {isDone ? (
            <Check size={18} />
          ) : (
            <span className="font-extrabold text-sm">{isActive && stepNumber != null ? stepNumber : ""}</span>
          )}
        </div>

        <p
          className={[
            "mt-2 text-[11px] sm:text-[12px] font-extrabold tracking-widest text-center",
            isActive ? "text-[#135BEC]" : "text-slate-500",
          ].join(" ")}
        >
          {label.toUpperCase()}
        </p>
      </div>

      {showLine ? (
        <div className="hidden md:block flex-1 h-[2px] bg-slate-200 mx-2 -mt-6 min-w-[20px]" />
      ) : null}
    </div>
  );
}
