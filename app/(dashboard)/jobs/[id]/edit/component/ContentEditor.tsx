import React, { useMemo } from "react";
import FieldSelect from "./FieldSelect";
import FieldInput from "./FieldInput";
import RichToolbar from "./RichToolbar";
import VacancyTable from "./VacancyTable";
import DropArea from "./DropArea";
import type { VacancyRow } from "./types";

export default function ContentEditor() {
  const vacancies = useMemo<VacancyRow[]>(
    () => [
      { id: "1", postName: "Assistant Audit Officer", department: "CAG", gradePay: "Level-8" },
      { id: "2", postName: "Income Tax Inspector", department: "CBDT", gradePay: "Level-7" },
    ],
    []
  );

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="p-4 sm:p-5 sm:p-6">
        <h1 className="text-[24px] sm:text-[34px] leading-tight font-extrabold text-slate-900">
          SSC CGL Recruitment 2024: 17,000+ Vacancies Notification Out
        </h1>
      </div>

      <div className="px-4 sm:px-5 sm:px-6 pb-4 sm:pb-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        <FieldSelect
          label="Organization"
          value="Staff Selection Commission (SSC)"
          options={["SSC", "UPSC", "IBPS", "RRB"]}
        />
        <FieldInput label="Application Deadline" value="12/15/2024" />
        <FieldInput label="Location" value="Across India" />
      </div>

      <RichToolbar />

      <div className="p-4 sm:p-5 sm:p-6">
        <h2 className="text-[18px] sm:text-[20px] font-extrabold text-slate-900">SSC CGL 2024 Notification</h2>
        <p className="mt-3 text-slate-600 leading-7 text-sm sm:text-base">
          The Staff Selection Commission has released the official notification for the Combined Graduate Level (CGL)
          Examination 2024. Interested and eligible candidates can apply online through the official website from today.
          This year, more than 17,000 vacancies have been announced across various departments.
        </p>

        <div className="mt-6 space-y-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-full bg-[#135BEC] shrink-0" />
              <h3 className="text-[16px] sm:text-[18px] font-extrabold text-slate-900">Eligibility Criteria</h3>
            </div>
            <div className="mt-3 text-slate-700 space-y-2 text-sm sm:text-base">
              <p className="font-semibold">
                Educational Qualification:{" "}
                <span className="font-normal text-slate-600">
                  Bachelor&apos;s Degree in any discipline from a recognized University or equivalent.
                </span>
              </p>
              <p className="font-semibold">
                Age Limit:{" "}
                <span className="font-normal text-slate-600">18 to 32 years (Relaxation as per Govt. rules).</span>
              </p>
              <p className="font-semibold">
                Nationality: <span className="font-normal text-slate-600">Candidate must be a citizen of India.</span>
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="h-6 w-1 rounded-full bg-[#135BEC] shrink-0" />
              <h3 className="text-[16px] sm:text-[18px] font-extrabold text-slate-900">Vacancy Details</h3>
            </div>
            <VacancyTable rows={vacancies} />
          </div>
        </div>

        <DropArea />
      </div>
    </div>
  );
}
