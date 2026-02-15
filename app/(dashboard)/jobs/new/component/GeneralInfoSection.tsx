import React from "react";
import { Info } from "lucide-react";
import FormSectionShell from "./FormSectionShell";
import IconTitle from "./IconTitle";
import TextField from "./TextField";
import SelectField from "./SelectField";

export default function GeneralInfoSection() {
  return (
    <FormSectionShell>
      <IconTitle icon={<Info size={18} />} title="General Information" />

      <div className="mt-5 space-y-4">
        <TextField label="Job Title / Post Name" placeholder="e.g., SSC CGL 2024 Tier 1 Recruitment" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectField label="Organization" value="Select Organization" options={["SSC", "UPSC", "RRB", "IBPS"]} />
          <SelectField label="Job Category" value="Central Government" options={["Central Government", "State Govt", "PSU"]} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField label="Total Vacancies" placeholder="0000" />
          <SelectField label="Employment Type" value="Permanent" options={["Permanent", "Contract", "Temporary"]} />
          <SelectField label="Location" value="All India / State" options={["All India", "State Wise", "City Wise"]} />
        </div>
      </div>
    </FormSectionShell>
  );
}
