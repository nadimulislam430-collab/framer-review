"use client";

import { useState } from "react";
import styles from "./Dashboard.module.css";
import IssueCard from "./IssueCard";
import { AuditReportData, Category } from "@/types";

interface DashboardProps {
    data: AuditReportData;
}

const CATEGORIES: Category[] = ["Links", "Typography", "Colors", "Spacing", "Responsive", "Template"];

export default function Dashboard({ data }: DashboardProps) {
    const [activeTab, setActiveTab] = useState<Category>("Links");

    // Filter issues by the currently selected category tab
    const filteredIssues = data.issues.filter(i => i.category === activeTab);

    return (
        <div className={styles.dashboardContainer}>

            {/* Bento Grid Header Metrics */}
            <section className={`${styles.metricsHeader} bento-grid`}>
                <div className="glass-panel bento-col-4">
                    <div className={styles.metricCard}>
                        <h3>Overall Score</h3>
                        <span className={`${styles.value} ${styles.healthScore}`}>{data.metrics.score}/100</span>
                    </div>
                </div>

                <div className="glass-panel bento-col-8">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", height: "100%", gap: "var(--space-4)" }}>
                        <div className={styles.metricCard} style={{ borderRight: "1px solid var(--border-light)" }}>
                            <h3>Critical</h3>
                            <span className={`${styles.value} ${styles.criticalValue}`}>{data.metrics.criticalCount}</span>
                        </div>
                        <div className={styles.metricCard} style={{ borderRight: "1px solid var(--border-light)" }}>
                            <h3>Warnings</h3>
                            <span className={`${styles.value} ${styles.warningValue}`}>{data.metrics.warningCount}</span>
                        </div>
                        <div className={styles.metricCard}>
                            <h3>Suggestions</h3>
                            <span className={`${styles.value} ${styles.suggestionValue}`}>{data.metrics.suggestionCount}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tabs Layout */}
            <section className={styles.tabsContainer}>
                <div className={styles.tabsList}>
                    {CATEGORIES.map(category => {
                        const count = data.issues.filter(i => i.category === category).length;
                        return (
                            <button
                                key={category}
                                className={`${styles.tabBtn} ${activeTab === category ? styles.tabActive : ""}`}
                                onClick={() => setActiveTab(category)}
                            >
                                {category} <span style={{ opacity: 0.5, marginLeft: "4px" }}>({count})</span>
                            </button>
                        );
                    })}
                </div>

                {/* Issue Cards List */}
                <div className={styles.issuesList}>
                    {filteredIssues.length > 0 ? (
                        filteredIssues.map((issue) => (
                            <IssueCard key={issue.id} issue={issue} />
                        ))
                    ) : (
                        <div className="glass-panel">
                            <p className={styles.emptyState}>No issues found for {activeTab}. Looking perfect!</p>
                        </div>
                    )}
                </div>
            </section>

        </div>
    );
}
