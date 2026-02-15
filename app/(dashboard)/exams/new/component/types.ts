export type StepKey = "basic" | "timeline" | "fees" | "review";

export type StepperStep = {
  key: StepKey;
  label: string;
  state: "done" | "active" | "todo";
};
