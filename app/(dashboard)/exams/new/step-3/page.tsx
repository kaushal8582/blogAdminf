import React from "react";
import AdminTopbar from "../component/AdminTopbar";
import Stepper from "../component/Stepper";
import Step3FeesLinks from "../component/Step3FeesLinks";
import type { StepperStep } from "../component/types";

export default function AdminCreateExamStep3Page() {
  const steps: StepperStep[] = [
    { key: "basic", label: "Basic Info", state: "done" },
    { key: "timeline", label: "Timeline & Syllabus", state: "done" },
    { key: "fees", label: "Fees & Links", state: "active" },
    { key: "review", label: "Review", state: "todo" },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* <AdminTopbar rightText="Draft: SSC CGL 2024" /> */}
      <Stepper steps={steps} />
      <Step3FeesLinks />
    </div>
  );
}
