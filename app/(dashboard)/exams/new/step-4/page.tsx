import React from "react";
import AdminTopbar from "../component/AdminTopbar";
import Stepper from "../component/Stepper";
import Step4ReviewPublish from "../component/Step4ReviewPublish";
import BottomActionBar from "../component/BottomActionBar";
import type { StepperStep } from "../component/types";

export default function AdminCreateExamStep4Page() {
  const steps: StepperStep[] = [
    { key: "basic", label: "General", state: "done" },
    { key: "timeline", label: "Timeline", state: "done" },
    { key: "fees", label: "Eligibility", state: "done" },
    { key: "review", label: "Review", state: "active" },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 pb-8">
      {/* <AdminTopbar /> */}
      <Stepper steps={steps} />
      <Step4ReviewPublish />
      <BottomActionBar />
    </div>
  );
}
