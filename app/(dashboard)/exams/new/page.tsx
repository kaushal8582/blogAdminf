import React from "react";
import AdminTopbar from "./component/AdminTopbar";
import Stepper from "./component/Stepper";
import Step1BasicInfo from "./component/Step1BasicInfo";
import type { StepperStep } from "./component/types";

export default function ScheduleNewExamPage() {
  const steps: StepperStep[] = [
    { key: "basic", label: "Basic Info", state: "active" },
    { key: "timeline", label: "Timeline & Syllabus", state: "todo" },
    { key: "fees", label: "Fees & Links", state: "todo" },
    { key: "review", label: "Review", state: "todo" },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* <AdminTopbar rightText="New exam" /> */}
      <Stepper steps={steps} />
      <Step1BasicInfo />
    </div>
  );
}
