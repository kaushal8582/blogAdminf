import React from "react";
import AdminTopbar from "../component/AdminTopbar";
import Stepper from "../component/Stepper";
import Step2TimelineSyllabus from "../component/Step2TimelineSyllabus";
import type { StepperStep } from "../component/types";

export default function AdminCreateExamStep2Page() {
  const steps: StepperStep[] = [
    { key: "basic", label: "Basic Info", state: "done" },
    { key: "timeline", label: "Timeline & Syllabus", state: "active" },
    { key: "fees", label: "Fees & Links", state: "todo" },
    { key: "review", label: "Review", state: "todo" },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* <AdminTopbar rightText="Draft: UPSC CSE 2024 Notification" /> */}
      <Stepper steps={steps} />
      <Step2TimelineSyllabus />
    </div>
  );
}
