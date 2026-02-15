export type ExamStatus = "UPCOMING" | "ONGOING" | "COMPLETED";

export type ExamRow = {
  id: string;
  name: string;
  ref: string;
  body: string;
  date: string;
  status: ExamStatus;
};
