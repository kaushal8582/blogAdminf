import React from "react";
import { CreditCard } from "lucide-react";
import Card from "./Card";
import SectionHeader from "./SectionHeader";

export default function ApplicationFeesReviewCard() {
  return (
    <Card className="overflow-hidden">
      <SectionHeader
        icon={<CreditCard size={18} />}
        title="Application Fees"
        action={
          <button type="button" className="text-[#135BEC] font-extrabold text-[13px]">
            Edit Section
          </button>
        }
      />

      <div className="p-4 sm:p-6">
        <div className="rounded-2xl border border-orange-200 bg-orange-50 px-4 sm:px-5 py-4 flex gap-3">
          <div className="h-9 w-9 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center font-extrabold shrink-0">
            !
          </div>
          <p className="text-[13px] text-orange-800 leading-relaxed">
            Payment can be made through BHIM UPI, Net Banking or by using Visa, Mastercard,
            Maestro, RuPay Credit or Debit cards.
          </p>
        </div>
      </div>
    </Card>
  );
}
