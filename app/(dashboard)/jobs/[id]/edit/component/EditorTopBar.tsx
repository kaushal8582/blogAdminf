import React from "react";
import BreadcrumbRow from "./BreadcrumbRow";
import TopBarActions from "./TopBarActions";

export default function EditorTopBar() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <BreadcrumbRow />
      <TopBarActions />
    </div>
  );
}
