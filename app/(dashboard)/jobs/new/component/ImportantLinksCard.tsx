import React from "react";
import { Link2, ExternalLink } from "lucide-react";
import FormSectionShell from "./FormSectionShell";
import IconTitle from "./IconTitle";
import TextField from "./TextField";

export default function ImportantLinksCard() {
  return (
    <FormSectionShell>
      <IconTitle icon={<Link2 size={18} />} title="Important Links" />

      <div className="mt-5 space-y-4">
        <TextField
          label="Apply Online URL"
          placeholder="https://ssc.gov.in/apply"
          rightSlot={
            <button
              type="button"
              className="h-9 w-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center"
              aria-label="Open link"
            >
              <ExternalLink size={16} className="text-slate-500" />
            </button>
          }
        />

        <TextField
          label="Official Website"
          placeholder="https://ssc.gov.in"
          rightSlot={
            <button
              type="button"
              className="h-9 w-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center"
              aria-label="Open link"
            >
              <ExternalLink size={16} className="text-slate-500" />
            </button>
          }
        />
      </div>
    </FormSectionShell>
  );
}
