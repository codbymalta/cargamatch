"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import AppHeader from "@/src/components/AppHeader";
import { EmptyState } from "@/src/components/EmptyState/EmptyState";
import { useRequireAuth } from "@/src/features/auth/hooks/useRequireAuth";
import { logoutSession } from "@/src/features/auth/services/authApi";
import {
    confirmFreight,
    completeFreight,
    listAssignedFreights,
    rejectFreight,
    listMyInterests,
    removeCancelledInterest,
} from "@/src/features/freight/services/freightApi";
import type { ApplicationData } from "./components/ApplicationsPanel/ApplicationsPanel.types";
import { toAssignedFreight, toApplicationData } from "@/src/features/freight/services/freightMapper";
import type { ActiveJobsTab } from "./ActiveJobsPage.types";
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
import { AssignmentsPanel } from "./components/AssignmentsPanel/AssignmentsPanel";
import type { AssignedFreight } from "./components/AssignmentsPanel/AssignmentsPanel.types";

export default function ActiveJobsPage() {
    useRequireAuth("motorista");

    const router = useRouter();
    const [activeTab, setActiveTab] = useState<ActiveJobsTab>("applications");
    const [applications, setApplications] = useState<ApplicationData[]>([]);
    const [isLoadingApplications, setIsLoadingApplications] = useState(true);
    const [applicationsError, setApplicationsError] = useState("");
    const [assignments, setAssignments] = useState<AssignedFreight[]>([]);
    const [isLoadingAssignments, setIsLoadingAssignments] = useState(true);
    const [assignmentsError, setAssignmentsError] = useState("");
    const [pendingAssignmentId, setPendingAssignmentId] = useState<number | null>(
        null,
    );
    const [pendingApplicationRemovalId, setPendingApplicationRemovalId] = useState<number | null>(
        null,
    );

    async function loadAssignments() {
        try {
            const apiAssignments = await listAssignedFreights();

            setAssignments(apiAssignments.map(toAssignedFreight));
        } catch (error) {
            setAssignmentsError(
                error instanceof Error
                    ? error.message
                    : "Não foi possível carregar as atribuições.",
            );
        } finally {
            setIsLoadingAssignments(false);
        }
    }

    async function loadApplications() {
        try {
            const apiInterests = await listMyInterests();

            setApplications(apiInterests.map(toApplicationData));
        } catch (error) {
            setApplicationsError(
                error instanceof Error
                    ? error.message
                    : "Não foi possível carregar as candidaturas.",
            );
        } finally {
            setIsLoadingApplications(false);
        }
    }

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadAssignments();
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, []);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadApplications();
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, []);
    async function handleLogout() {
        try {
            await logoutSession();
            router.replace("/login");
        } catch {
            toast.error("Não foi possível encerrar a sessão. Tente novamente.");
        }
    }

    async function handleAcceptAssignment(assignmentId: number) {
        try {
            setPendingAssignmentId(assignmentId);
            setAssignmentsError("");

            await confirmFreight(assignmentId);

            setAssignments((currentAssignments) =>
                currentAssignments.map((assignment) =>
                    assignment.id === assignmentId
                        ? { ...assignment, status: "EM_ANDAMENTO" }
                        : assignment,
                ),
            );
        } catch (error) {
            setAssignmentsError(
                error instanceof Error
                    ? error.message
                    : "Não foi possível confirmar a atribuição.",
            );
        } finally {
            setPendingAssignmentId(null);
        }
    }

    async function handleRejectAssignment(assignmentId: number) {
        try {
            setPendingAssignmentId(assignmentId);
            setAssignmentsError("");

            await rejectFreight(assignmentId);

            setAssignments((currentAssignments) =>
                currentAssignments.filter((assignment) => assignment.id !== assignmentId),
            );
        } catch (error) {
            setAssignmentsError(
                error instanceof Error
                    ? error.message
                    : "Não foi possível recusar a atribuição.",
            );
        } finally {
            setPendingAssignmentId(null);
        }
    }

    async function handleCompleteAssignment(assignmentId: number) {
        try {
            setPendingAssignmentId(assignmentId);
            setAssignmentsError("");

            await completeFreight(assignmentId);

            setAssignments((currentAssignments) =>
                currentAssignments.filter((assignment) => assignment.id !== assignmentId),
            );
        } catch (error) {
            setAssignmentsError(
                error instanceof Error
                    ? error.message
                    : "Não foi possível finalizar a entrega.",
            );
        } finally {
            setPendingAssignmentId(null);
        }
    }

    async function handleRemoveCancelledApplication(applicationId: number) {
        try {
            setPendingApplicationRemovalId(applicationId);

            const response = await removeCancelledInterest(applicationId);

            setApplications((currentApplications) =>
                currentApplications.filter((application) => application.id !== applicationId),
            );
            toast.success(response.message);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Não foi possível remover a candidatura.",
            );
        } finally {
            setPendingApplicationRemovalId(null);
        }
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
                account={{ label: "FUNÇÃO ATIVA", value: "MOTORISTA" }}
                onLogout={handleLogout}
            />

            <PageHeader>
                <TitleRow>
                    <TitleIcon className="material-icons" aria-hidden="true">
                        sensors
                    </TitleIcon>
                    <PageTitle>RASTREADOR DE TRABALHOS ATIVOS</PageTitle>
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
                    CANDIDATURAS ({applications.length})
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
                    applicationsError ? (
                        <EmptyState
                            icon={<span className="material-icons">error_outline</span>}
                            title="FALHA AO CARREGAR CANDIDATURAS"
                            description={applicationsError}
                        />
                    ) : (
                        <ApplicationsPanel
                            applications={applications}
                            isLoading={isLoadingApplications}
                            pendingRemovalId={pendingApplicationRemovalId}
                            onRemoveCancelled={handleRemoveCancelledApplication}
                        />
                    )
                ) : assignmentsError ? (
                    <EmptyState
                        icon={<span className="material-icons">error_outline</span>}
                        title="FALHA AO CARREGAR ATRIBUIÇÕES"
                        description={assignmentsError}
                    />
                ) : (
                    <AssignmentsPanel
                        assignments={assignments}
                        isLoading={isLoadingAssignments}
                        pendingAssignmentId={pendingAssignmentId}
                        onAccept={handleAcceptAssignment}
                        onReject={handleRejectAssignment}
                        onComplete={handleCompleteAssignment}
                    />
                )}
            </TabPanel>
        </PageContainer>
    );
}
