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
    TabPanel,
    Tabs,
    TitleIcon,
    TitleRow,
} from "./ActiveJobsPage.styles";
import { ApplicationsPanel } from "./components/ApplicationsPanel/ApplicationsPanel";
import { applicationsMock } from "./components/ApplicationsPanel/ApplicationsPanel.data";
import { AssignmentsPanel } from "./components/AssignmentsPanel/AssignmentsPanel";
import { mockAssignments } from "./components/AssignmentsPanel/AssignmentsPanel.data";
import { useRouter } from "next/navigation";
import AppHeader from "@/src/components/AppHeader";

export default function ActiveJobsPage() {
    useRequireAuth("motorista");

    const router = useRouter();

    function handleLogout() {
        sessionStorage.removeItem("cargamatch_token");
        sessionStorage.removeItem("cargamatch_role");
        router.replace("/login");
    }

    const [activeTab, setActiveTab] = useState<ActiveJobsTab>("applications");
    const [assignments, setAssignments] = useState(mockAssignments);

    function handleAcceptAssignment(assignmentId: number) {
        setAssignments((currentAssignments) =>
            currentAssignments.map((assignment) =>
                assignment.id === assignmentId
                    ? {
                        ...assignment,
                        status: "FECHADO",
                    }
                    : assignment,
            ),
        );
    }

    function handleRejectAssignment(assignmentId: number) {
        setAssignments((currentAssignments) =>
            currentAssignments.filter(
                (assignment) => assignment.id !== assignmentId,
            ),
        );
    }

    return (
        <PageContainer>
            <AppHeader
                brandIcon="local_shipping"
                navigation={[
                    {
                        id: "freights",
                        label: "PAINEL DE FRETES",
                        onClick: () => router.push("/motorista/fretes"),
                    },
                    {
                        id: "jobs",
                        label: "TRABALHOS ATIVOS",
                        active: true,
                        onClick: () => router.push("/motorista/trabalhos"),
                    },
                ]}
                account={{
                    label: "FUNÇÃO ATIVA",
                    value: "MOTORISTA",
                }}
                onLogout={handleLogout}
            />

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
                    &gt; STATUS DE CANDIDATURA E ATRIBUIÇÕES
                </PageSubtitle>
            </PageHeader>

            <Tabs role="tablist" aria-label="Trabalhos ativos">
                <TabButton
                    id="applications-tab"
                    type="button"
                    role="tab"
                    aria-controls="applications-panel"
                    $active={activeTab === "applications"}
                    aria-selected={activeTab === "applications"}
                    onClick={() => setActiveTab("applications")}
                >
                    CANDIDATURAS ({applicationsMock.length})
                </TabButton>

                <TabButton
                    id="assignments-tab"
                    type="button"
                    role="tab"
                    aria-controls="assignments-panel"
                    $active={activeTab === "assignments"}
                    aria-selected={activeTab === "assignments"}
                    onClick={() => setActiveTab("assignments")}
                >
                    ATRIBUIÇÕES ({assignments.length})
                </TabButton>
            </Tabs>

            <TabPanel
                id={`${activeTab}-panel`}
                role="tabpanel"
                aria-labelledby={`${activeTab}-tab`}
            >
                {activeTab === "applications" ? (
                    <ApplicationsPanel applications={applicationsMock} />
                ) : (
                    <AssignmentsPanel
                        assignments={assignments}
                        onAccept={handleAcceptAssignment}
                        onReject={handleRejectAssignment}
                    />
                )}
            </TabPanel>
        </PageContainer>
    );
}
