// src/types/index.ts

export type Severity = "Critical" | "Warning" | "Suggestion";
export type Category = "Links" | "Typography" | "Colors" | "Spacing" | "Responsive" | "Template";

export interface DashboardMetrics {
    totalIssues: number;
    criticalCount: number;
    warningCount: number;
    suggestionCount: number;
    score: number; // e.g. 0-100 overall health score
}

export interface AuditIssue {
    id: string;
    category: Category;
    severity: Severity;
    title: string;
    description: string;
    suggestion: string;
    location?: string; // e.g. url, page name, or element tag
    snippetImage?: string | null;
}

export interface AuditReportData {
    url: string;
    timestamp: string;
    metrics: DashboardMetrics;
    issues: AuditIssue[];
}
