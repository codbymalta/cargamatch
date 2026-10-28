"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import AppHeader from "@/src/components/AppHeader";
import { Button } from "@/src/components/Button/Button";
import { EmptyState } from "@/src/components/EmptyState/EmptyState";
import { LoadingState } from "@/src/components/LoadingState/LoadingState";
import { useRequireAuth } from "@/src/features/auth/hooks/useRequireAuth";
import { logoutSession } from "@/src/features/auth/services/authApi";
import {
    listDispatcherFreights,
    listFreightInterests,
    selectFreightDriver,
} from "@/src/features/freight/services/freightApi";
import type {
    ApiDispatcherFreight,
    ApiFreightInterest,
} from "@/src/features/freight/services/freightApi.types";
import type { FleetDispatch } from "./FleetStatus.types";
import * as S from "./FleetStatus.styles";

function formatCurrency(value: number) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(value);
}

function formatDeadline(deadline: string) {
    return new Intl.DateTimeFormat("pt-BR", {
        timeZone: "UTC",
    }).format(new Date(deadline));
}

function toFleetDispatch(
    freight: ApiDispatcherFreight,
    interests: ApiFreightInterest[],
): FleetDispatch {
    return {
        id: freight.id,
        cargoType: freight.cargoType,
        status: freight.status,
        origin: freight.origin,
        destination: freight.destination,
        value: freight.value,
        deadline: freight.deadline,
        candidates: interests.map((interest) => ({
            id: interest.driver.id,
            name: interest.driver.name,
            location: interest.driver.city,
            truckType: interest.driver.truckType,
            capacity: interest.driver.capacity,
            status: interest.status,
        })),
    };
}

export default function FleetStatus() {
    useRequireAuth("despachante");

    const router = useRouter();
    const [dispatches, setDispatches] = useState<FleetDispatch[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [assigningCandidateId, setAssigningCandidateId] = useState<number | null>(
        null,
    );

    async function loadDispatches() {
        try {
            setIsLoading(true);
            setErrorMessage("");

            const freights = await listDispatcherFreights();
            const dispatchesWithCandidates = await Promise.all(
                freights.map(async (freight) => {
                    const { interests } = await listFreightInterests(freight.id);

                    return toFleetDispatch(freight, interests);
                }),
            );

            setDispatches(dispatchesWithCandidates);
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Não foi possível carregar o status da frota.",
            );
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadDispatches();
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, []);

    function handleRefresh() {
        void loadDispatches();
    }

    async function handleAssignDriver(freightId: number, driverId: number) {
        try {
            setAssigningCandidateId(driverId);

            const response = await selectFreightDriver(freightId, driverId);

            toast.success(response.message);
            await loadDispatches();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Não foi possível atribuir o motorista.",
            );
        } finally {
            setAssigningCandidateId(null);
        }
    }

    async function handleLogout() {
        try {
            await logoutSession();
        } finally {
            router.replace("/login");
        }
    }

    return (
        <S.Page>
            <AppHeader
                brandIcon="local_shipping"
                navigation={[
                    {
                        id: "dispatch",
                        label: "DESPACHAR CARGA",
                        onClick: () => router.push("/despachante/fretes"),
                    },
                    {
                        id: "fleet",
                        label: "STATUS DE FROTA",
                        active: true,
                    },
                ]}
                account={{ label: "FUNÇÃO ATIVA", value: "DESPACHANTE" }}
                onLogout={handleLogout}
            />

            <S.Content>
                <S.TopRow>
                    <S.PageIntro>
                        <span className="material-icons" aria-hidden="true">
                            monitor_heart
                        </span>

                        <div>
                            <h1>STATUS DE FROTA</h1>
                            <p>&gt; MONITORANDO CARGAS DESPACHADAS E CANDIDATOS</p>
                        </div>
                    </S.PageIntro>

                    <S.NewDispatchWrapper>
                        <Button
                            type="button"
                            disabled={isLoading}
                            onClick={handleRefresh}
                        >
                            <span className="material-icons" aria-hidden="true">
                                refresh
                            </span>
                            {isLoading ? "ATUALIZANDO..." : "ATUALIZAR"}
                        </Button>

                        <Button
                            type="button"
                            onClick={() => router.push("/despachante/fretes")}
                        >
                            <span className="material-icons" aria-hidden="true">
                                add_box
                            </span>
                            NOVO DESPACHO
                        </Button>
                    </S.NewDispatchWrapper>
                </S.TopRow>

                <S.Divider />

                {isLoading ? (
                    <LoadingState message="CARREGANDO STATUS DA FROTA..." />
                ) : errorMessage ? (
                    <EmptyState
                        icon={
                            <span className="material-icons" aria-hidden="true">
                                error_outline
                            </span>
                        }
                        title="FALHA AO CARREGAR A FROTA"
                        description={errorMessage}
                    />
                ) : dispatches.length === 0 ? (
                    <EmptyState
                        icon={
                            <span className="material-icons" aria-hidden="true">
                                local_shipping
                            </span>
                        }
                        title="NENHUM FRETE DESPACHADO"
                        description="Publique um frete para acompanhar candidatos e atribuições."
                        action={
                            <Button
                                type="button"
                                onClick={() => router.push("/despachante/fretes")}
                            >
                                NOVO DESPACHO
                            </Button>
                        }
                    />
                ) : (
                    <S.DispatchList>
                        {dispatches.map((dispatch) => (
                            <S.DispatchCard key={dispatch.id}>
                                <S.DispatchCardHeader>
                                    <div>
                                        <S.DispatchId>
                                            ID DE DESPACHO: {dispatch.id}
                                        </S.DispatchId>

                                        <S.CargoType>{dispatch.cargoType}</S.CargoType>
                                    </div>

                                    <S.StatusBadge>{dispatch.status}</S.StatusBadge>
                                </S.DispatchCardHeader>

                                <S.DispatchInfoGrid>
                                    <S.InfoItem>
                                        <S.InfoLabel>
                                            <span className="material-icons" aria-hidden="true">
                                                location_on
                                            </span>
                                            ROTA
                                        </S.InfoLabel>

                                        <S.RouteValue>
                                            {dispatch.origin}
                                            <span aria-hidden="true">→</span>
                                            {dispatch.destination}
                                        </S.RouteValue>
                                    </S.InfoItem>

                                    <S.InfoItem>
                                        <S.InfoLabel>
                                            <span className="material-icons" aria-hidden="true">
                                                attach_money
                                            </span>
                                            VALOR
                                        </S.InfoLabel>

                                        <S.HighlightValue>
                                            {formatCurrency(dispatch.value)}
                                        </S.HighlightValue>
                                    </S.InfoItem>

                                    <S.InfoItem>
                                        <S.InfoLabel>
                                            <span className="material-icons" aria-hidden="true">
                                                calendar_today
                                            </span>
                                            PRAZO
                                        </S.InfoLabel>

                                        <S.HighlightValue>
                                            {formatDeadline(dispatch.deadline)}
                                        </S.HighlightValue>
                                    </S.InfoItem>

                                    <S.InfoItem>
                                        <S.InfoLabel>
                                            <span className="material-icons" aria-hidden="true">
                                                person_outline
                                            </span>
                                            CANDIDATOS
                                        </S.InfoLabel>

                                        <S.HighlightValue>
                                            {dispatch.candidates.length}
                                        </S.HighlightValue>
                                    </S.InfoItem>
                                </S.DispatchInfoGrid>

                                <S.CandidateRoster>
                                    <S.RosterTitle>ROSTER DE CANDIDATOS</S.RosterTitle>

                                    {dispatch.candidates.length === 0 ? (
                                        <S.EmptyMessage>
                                            Nenhum motorista demonstrou interesse neste frete.
                                        </S.EmptyMessage>
                                    ) : (
                                        dispatch.candidates.map((candidate) => {
                                            const canAssign =
                                                dispatch.status === "ABERTO" &&
                                                candidate.status === "PENDENTE";

                                            return (
                                                <S.CandidateCard key={candidate.id}>
                                                    <S.CandidateHeader>
                                                        <div>
                                                            <S.CandidateName>
                                                                {candidate.name}
                                                            </S.CandidateName>

                                                            <S.CandidateLocation>
                                                                LOC: {candidate.location}
                                                            </S.CandidateLocation>

                                                            <S.CandidateDetails>
                                                                <span>
                                                                    CAMINHÃO: {candidate.truckType}
                                                                </span>
                                                                <span>
                                                                    CAPACIDADE: {candidate.capacity.toLocaleString("pt-BR")} KG
                                                                </span>
                                                            </S.CandidateDetails>
                                                        </div>

                                                        <S.CandidateStatus>
                                                            {candidate.status}
                                                        </S.CandidateStatus>
                                                    </S.CandidateHeader>

                                                    {canAssign && (
                                                        <Button
                                                            type="button"
                                                            disabled={
                                                                assigningCandidateId ===
                                                                candidate.id
                                                            }
                                                            onClick={() =>
                                                                void handleAssignDriver(
                                                                    dispatch.id,
                                                                    candidate.id,
                                                                )
                                                            }
                                                        >
                                                            {assigningCandidateId === candidate.id
                                                                ? "ATRIBUINDO..."
                                                                : "ATRIBUIR MOTORISTA"}
                                                        </Button>
                                                    )}
                                                </S.CandidateCard>
                                            );
                                        })
                                    )}
                                </S.CandidateRoster>
                            </S.DispatchCard>
                        ))}
                    </S.DispatchList>
                )}
            </S.Content>
        </S.Page>
    );
}
