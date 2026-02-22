"use client";

import { useState } from "react";
import styles from "./IssueCard.module.css";
import { AuditIssue } from "@/types";

interface IssueCardProps {
    issue: AuditIssue;
}

export default function IssueCard({ issue }: IssueCardProps) {
    const [expanded, setExpanded] = useState(false);

    // Map severity to dynamic class names
    const severityClassMap = {
        Critical: styles.severityCritical,
        Warning: styles.severityWarning,
        Suggestion: styles.severitySuggestion,
    };

    const badgeClassMap = {
        Critical: styles.badgeCritical,
        Warning: styles.badgeWarning,
        Suggestion: styles.badgeSuggestion,
    };

    return (
        <div
            className={`${styles.card} ${severityClassMap[issue.severity]}`}
            onClick={() => setExpanded(!expanded)}
        >
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <h3 className={styles.title}>{issue.title}</h3>
                    {issue.location && <span className={styles.location}>{issue.location}</span>}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span className={`${styles.badge} ${badgeClassMap[issue.severity]}`}>
                        {issue.severity}
                    </span>
                    <div className={`${styles.toggleIcon} ${expanded ? styles.expanded : ""}`}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </div>
                </div>
            </div>

            {expanded && (
                <div className={styles.body}>
                    <p className={styles.description}>{issue.description}</p>

                    <div className={styles.fixPanel}>
                        <div className={styles.fixHeader}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                            </svg>
                            Suggested Fix
                        </div>
                        <p className={styles.fixText}>{issue.suggestion}</p>
                    </div>

                    {issue.snippetImage && (
                        <div className={styles.screenshotContainer}>
                            <img
                                src={issue.snippetImage}
                                alt={`Visual snippet for ${issue.title}`}
                                className={styles.screenshotImage}
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
