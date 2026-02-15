export type NavItem = {
  id: string;
  label: string;
  href: string;
  icon: "grid" | "briefcase" | "file" | "award" | "id" | "book" | "users" | "settings";
};

export type StatItem = {
  id: string;
  label: string;
  value: string;
  chip?: string;
  tone: "blue" | "orange" | "green" | "purple";
  icon: "briefcase" | "file" | "users" | "calendar";
};

export type QuickAction = {
  id: string;
  label: string;
  tone: "primary" | "neutral";
  icon: "plus" | "file" | "refresh" | "send";
  href?: string;
};

export type Activity = {
  id: string;
  tone: "blue" | "green" | "indigo" | "orange";
  titleBold: string;
  titleRest: string;
  time: string;
  icon: "edit" | "check" | "sparkle" | "alert";
};
