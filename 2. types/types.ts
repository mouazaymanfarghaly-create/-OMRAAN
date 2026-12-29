export type ProjectStatus = "planned" | "in_progress" | "under_review" | "delayed" | "completed" | "suspended";
export type Project = {
  id: string; code: string; name: string; category: string; region: string;
  status: ProjectStatus; progress: number; start_date: string | null;
  expected_end_date: string | null; description: string | null; created_at: string;
};
export const statusLabels: Record<ProjectStatus,string> = {
  planned:"مخطط له", in_progress:"قيد التنفيذ", under_review:"قيد المراجعة",
  delayed:"متأخر", completed:"مكتمل", suspended:"متوقف مؤقتًا"
};
