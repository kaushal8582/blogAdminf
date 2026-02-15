import React from "react";
import { BadgeIndianRupee } from "lucide-react";
import FormSectionShell from "./FormSectionShell";
import IconTitle from "./IconTitle";
import TextField from "./TextField";

export default function FeeStructureSection() {
  return (
    <FormSectionShell>
      <IconTitle icon={<BadgeIndianRupee size={18} />} title="Application Fee Structure" />

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        <TextField label="Gen / OBC / EWS" placeholder="₹ 500" />
        <TextField label="SC / ST / PH" placeholder="₹ 0" />
        <TextField label="All Category Female" placeholder="₹ 0" />
      </div>

      <div className="mt-4">
        <TextField label="Fee Payment Method" placeholder="Debit Card, Credit Card, Net Banking, UPI etc." />
      </div>
    </FormSectionShell>
  );
}
