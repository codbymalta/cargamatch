"use client";

import { EmptyState } from "@/src/components/EmptyState/EmptyState";
import { LoadingState } from "@/src/components/LoadingState/LoadingState";
import { StatusBadge } from "@/src/components/StatusBadge/StatusBadge";
import type {
    ApplicationStatus,
    ApplicationsPanelProps,
} from "./ApplicationsPanel.types";
import {
    ApplicationCard,
    CardHeader,
    CardFooter,
    DateValue,
    DetailGroup,
    DetailLabel,
    DetailValue,
    DetailsGrid,
    DispatcherIcon,
    DispatcherInfo,
    DispatcherName,
    PanelContainer,
    PriceValue,
    RemoveButton,
} from "./ApplicationsPanel.styles";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
});

const statusConfig: Record<
    ApplicationStatus,
    {
        label: string;
        variant: "info" | "warning" | "danger";
    }
> = {
    PENDENTE: {
        label: "PENDENTE",
        variant: "info",
    },
    SELECIONADO: {
        label: "SELECIONADO",
        variant: "warning",
    },
    RECUSADO: {
        label: "RECUSADO",
        variant: "danger",
    },
    CANCELADO: {
        label: "CANCELADO",
        variant: "danger",
    },
};

export function ApplicationsPanel({
    applications,
    isLoading = false,
    pendingRemovalId = null,
    onRemoveCancelled,
}: ApplicationsPanelProps) {
    if (isLoading) {
        return (
            <LoadingState message="CARREGANDO CANDIDATURAS..." />
        );
    }

    if (applications.length === 0) {
        return (
            <EmptyState
                icon={
                    <span
                        className="material-icons"
                        aria-hidden="true"
                    >
                        assignment_late
                    </span>
                }
                title="NENHUMA CANDIDATURA ATIVA"
                description="As solicitações enviadas para fretes aparecerão aqui."
            />
        );
    }

    return (
        <PanelContainer>
            {applications.map((application) => {
                const status = statusConfig[application.status];
                const isPendingRemoval = pendingRemovalId === application.id;

                return (
                    <ApplicationCard key={application.id}>
                        <CardHeader>
                            <DispatcherInfo>
                                <DispatcherIcon
                                    className="material-icons"
                                    aria-hidden="true"
                                >
                                    business
                                </DispatcherIcon>

                                <DispatcherName>
                                    {application.dispatcherName ??
                                        "DESPACHANTE DESCONHECIDO"}
                                </DispatcherName>
                            </DispatcherInfo>

                            <StatusBadge variant={status.variant}>
                                {status.label}
                            </StatusBadge>
                        </CardHeader>

                        <DetailsGrid>
                            <DetailGroup>
                                <DetailLabel>TIPO DE CARGA</DetailLabel>
                                <DetailValue>
                                    {application.cargoType}
                                </DetailValue>
                            </DetailGroup>

                            <DetailGroup>
                                <DetailLabel>ROTA</DetailLabel>
                                <DetailValue>
                                    {application.origin}
                                    {" → "}
                                    {application.destination}
                                </DetailValue>
                            </DetailGroup>

                            <DetailGroup>
                                <DetailLabel>REMUNERAÇÃO</DetailLabel>
                                <PriceValue>
                                    {currencyFormatter.format(
                                        application.value,
                                    )}
                                </PriceValue>
                            </DetailGroup>

                            <DetailGroup>
                                <DetailLabel>DATA DE REGISTRO</DetailLabel>
                                <DateValue>
                                    {application.registeredAt}
                                </DateValue>
                            </DetailGroup>
                        </DetailsGrid>

                        {application.status === "CANCELADO" && onRemoveCancelled && (
                            <CardFooter>
                                <RemoveButton
                                    type="button"
                                    disabled={isPendingRemoval}
                                    onClick={() => onRemoveCancelled(application.id)}
                                >
                                    {isPendingRemoval
                                        ? "Removendo..."
                                        : "Remover do histórico"}
                                </RemoveButton>
                            </CardFooter>
                        )}
                    </ApplicationCard>
                );
            })}
        </PanelContainer>
    );
}
