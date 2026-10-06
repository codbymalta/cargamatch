"use client";

import { useState } from "react";
import type { ActiveJobsTab } from "./ActiveJobsPage.types";
import { useRequireAuth } from "@/src/features/auth/hooks/useRequireAuth";

export default function ActiveJobsPage() {
    useRequireAuth("motorista");
    const [activeTab, setActiveTab] = useState<ActiveJobsTab>("applications");

    return (
        <main>
            <h1>RASTREADOR DE TRABALHOS ATIVOS</h1>

            <div role="tablist" aria-label="Trabalhos ativos">
                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "applications"}
                    onClick={() => setActiveTab("applications")}
                >
                    CANDIDATURAS
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "assignments"}
                    onClick={() => setActiveTab("assignments")}
                >
                    ATRIBUIÇÕES
                </button>
            </div>
        </main>
    );
}