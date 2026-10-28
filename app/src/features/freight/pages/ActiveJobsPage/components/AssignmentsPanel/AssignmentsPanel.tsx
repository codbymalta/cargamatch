"use client";

import { EmptyState } from "@/src/components/EmptyState/EmptyState";
import { LoadingState } from "@/src/components/LoadingState/LoadingState";
import { StatusBadge } from "@/src/components/StatusBadge/StatusBadge";
import type {
    AssignmentStatus,
    AssignmentsPanelProps,
} from "./AssignmentsPanel.types";
import {
    AcceptButton,
    AccentValue,
    ActionButtons,
    ActionFooter,
    ActionNotice,
    AssignmentCard,
    AssignmentDetails,
    AssignmentHeader,
    DetailBlock,
    DetailLabel,
    DetailValue,
    DispatcherIcon,
    DispatcherInfo,
    DispatcherName,
    PanelContainer,
    RejectButton,
    Route,
} from "./AssignmentsPanel.styles";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
});

const deadlineFormatter = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC",
});

const statusConfig: Record<
    AssignmentStatus,
    { label: string; variant: "warning" | "success" }
> = {
    SELECIONADO: {
        label: "Aguardando confirmação",
        variant: "warning",
    },
    EM_ANDAMENTO: {
        label: "Em andamento",
        variant: "success",
    },
};

export function AssignmentsPanel({
    assignments,
    isLoading = false,
    pendingAssignmentId = null,
    onAccept,
    onReject,
    onComplete,
}: AssignmentsPanelProps) {
    if (isLoading) {
        return <LoadingState message="CARREGANDO ATRIBUIÇÕES..." />;
    }

    if (assignments.length === 0) {
        return (
            <EmptyState
                icon={<span className="material-icons">assignment_late</span>}
                title="NENHUMA ATRIBUIÇÃO ATIVA"
                description="Quando um despachante selecionar você para um frete, ele aparecerá aqui."
            />
        );
    }

    return (
        <PanelContainer>
            {assignments.map((assignment) => {
                const status = statusConfig[assignment.status];
                const isPending = pendingAssignmentId === assignment.id;
                const isAwaitingConfirmation =
                    assignment.status === "SELECIONADO";
                const isInProgress = assignment.status === "EM_ANDAMENTO";

                return (
                    <AssignmentCard key={assignment.id}>
                        <AssignmentHeader>
                            <DispatcherInfo>
                                <DispatcherIcon
                                    className="material-icons"
                                    aria-hidden="true"
                                >
                                    business
                                </DispatcherIcon>

                                <DispatcherName>
                                    {assignment.dispatcher.companyName ||
                                        "Despachante desconhecido"}
                                </DispatcherName>
                            </DispatcherInfo>

                            <StatusBadge variant={status.variant}>
                                {status.label}
                            </StatusBadge>
                        </AssignmentHeader>

                        <AssignmentDetails>
                            <DetailBlock>
                                <DetailLabel>Carga & rota</DetailLabel>
                                <DetailValue>{assignment.cargoType}</DetailValue>
                                <Route>
                                    {assignment.origin} → {assignment.destination}
                                </Route>
                            </DetailBlock>

                            <DetailBlock>
                                <DetailLabel>Remuneração</DetailLabel>
                                <AccentValue>
                                    {currencyFormatter.format(assignment.value)}
                                </AccentValue>
                            </DetailBlock>

                            <DetailBlock>
                                <DetailLabel>Prazo</DetailLabel>
                                <AccentValue>
                                    {deadlineFormatter.format(
                                        new Date(assignment.deadline),
                                    )}
                                </AccentValue>
                            </DetailBlock>
                        </AssignmentDetails>

                        {isAwaitingConfirmation && (
                            <ActionFooter>
                                <ActionNotice>
                                    ▪ Ação necessária: confirmar atribuição
                                </ActionNotice>

                                <ActionButtons>
                                    <AcceptButton
                                        type="button"
                                        disabled={isPending}
                                        onClick={() => onAccept(assignment.id)}
                                    >
                                        ✓ Aceitar trabalho
                                    </AcceptButton>

                                    <RejectButton
                                        type="button"
                                        disabled={isPending}
                                        onClick={() => onReject(assignment.id)}
                                    >
                                        ⊠ Recusar
                                    </RejectButton>
                                </ActionButtons>
                            </ActionFooter>
                        )}

                        {isInProgress && (
                            <ActionFooter>
                                <ActionNotice>
                                    Entrega em andamento: finalize ao concluir.
                                </ActionNotice>

                                <ActionButtons>
                                    <AcceptButton
                                        type="button"
                                        disabled={isPending}
                                        onClick={() => void onComplete?.(assignment.id)}
                                    >
                                        Finalizar entrega
                                    </AcceptButton>
                                </ActionButtons>
                            </ActionFooter>
                        )}
                    </AssignmentCard>
                );
            })}
        </PanelContainer>
    );
}
