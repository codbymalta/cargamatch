"use client";

import { useState } from "react";
import type { ActiveJobsTab } from "./ActiveJobsPage.types";
import { useRequireAuth } from "@/src/features/auth/hooks/useRequireAuth";
import {
    PageContainer,
    PageHeader,
    PageSubtitle,
    PageTitle,
    TabButton,
    Tabs,
    TitleIcon,
    TitleRow,
} from "./ActiveJobsPage.styles";
import { ApplicationsPanel } from "./components/ApplicationsPanel/ApplicationsPanel";
import { applicationsMock } from "./components/ApplicationsPanel/ApplicationsPanel.data";
import { AssignmentsPanel } from "./components/AssignmentsPanel/AssignmentsPanel";
import { mockAssignments } from "./components/AssignmentsPanel/AssignmentsPanel.data";

export default function ActiveJobsPage() {
    useRequireAuth("motorista");
    const [activeTab, setActiveTab] = useState<ActiveJobsTab>("applications");

    return (
        <PageContainer>
            <PageHeader>
                <TitleRow>
                    <TitleIcon
                        className="material-icons"
                        aria-hidden="true"
                    >
                        sensors
                    </TitleIcon>

                    <PageTitle>
                        RASTREADOR DE TRABALHOS ATIVOS
                    </PageTitle>
                </TitleRow>

                <PageSubtitle>
                    &gt; MONITORANDO STATUS DE CANDIDATURA E ATRIBUIÇÕES
                </PageSubtitle>
            </PageHeader>

            <Tabs role="tablist" aria-label="Trabalhos ativos">
                <TabButton
                    type="button"
                    role="tab"
                    $active={activeTab === "applications"}
                    aria-selected={activeTab === "applications"}
                    onClick={() => setActiveTab("applications")}
                >
                    CANDIDATURAS
                </TabButton>

                <TabButton
                    type="button"
                    role="tab"
                    $active={activeTab === "assignments"}
                    aria-selected={activeTab === "assignments"}
                    onClick={() => setActiveTab("assignments")}
                >
                    ATRIBUIÇÕES
                </TabButton>
            </Tabs>
        </PageContainer>
    );
}