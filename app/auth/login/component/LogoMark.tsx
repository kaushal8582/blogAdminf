import React from "react";
import { Landmark } from "lucide-react";

type Props = {
  title?: string;
  subtitle?: string;
};

export default function LogoMark({
  title = "Govt Job Alerts",
  subtitle = "Secure Administrative Access",
}: Props) {
  return (
    <div className="text-center">
      <div className="mx-auto h-14 w-14 rounded-full bg-white shadow-sm border border-slate-200 flex items-center justify-center">
        <Landmark className="text-[#135BEC]" size={26} />
      </div>

      <h1 className="mt-5 text-[22px] sm:text-[24px] font-extrabold text-slate-900">
        {title}
      </h1>
      <p className="mt-1 text-slate-500 font-medium">{subtitle}</p>
    </div>
  );
}
