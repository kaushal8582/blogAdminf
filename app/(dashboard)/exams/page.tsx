import React from "react";
import TopSearchBar from "./component/TopSearchBar";
import PageHeader from "./component/PageHeader";
import StatCards from "./component/StatCards";
import ExamsTable from "./component/ExamsTable";
import PaginationBar from "./component/PaginationBar";
import FooterBar from "./component/FooterBar";

export default function AdminExamsManagementPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <TopSearchBar />
      <PageHeader />
      <StatCards />
      <ExamsTable />
      <PaginationBar />
      <FooterBar />
    </div>
  );
}
