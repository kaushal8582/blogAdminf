import React from "react";
import { CalendarDays } from "lucide-react";
import FormSectionShell from "./FormSectionShell";
import IconTitle from "./IconTitle";
import TextField from "./TextField";

export default function ImportantDatesSection() {
  return (
    <FormSectionShell>
      <IconTitle icon={<CalendarDays size={18} />} title="Important Dates" />

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextField label="Application Start Date" placeholder="mm/dd/yyyy" />
        <TextField label="Last Date to Apply" placeholder="mm/dd/yyyy" />
        <TextField label="Fee Payment Last Date" placeholder="mm/dd/yyyy" />
        <TextField label="Exam / Interview Date" placeholder="mm/dd/yyyy" />
      </div>
    </FormSectionShell>
  );
}
