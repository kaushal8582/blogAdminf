export type JobStatus = "Published" | "Draft" | "Archived";

export type JobRowData = {
  id: string;
  title: string;
  org: string;
  category: string;
  postedDate: string;
  deadline: string;
  deadlineTone?: "danger" | "muted";
  status: JobStatus;
};
