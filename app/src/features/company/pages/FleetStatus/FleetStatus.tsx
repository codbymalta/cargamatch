"use client";

import { useCallback, useEffect, useState } from "react";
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
import type { FleetCandidate, FleetDispatch } from "./FleetStatus.types";
import * as S from "./FleetStatus.styles";

type FleetStatusMode = "active" | "history";

type FleetStatusProps = {
    mode?: FleetStatusMode;
};

type SortOption = "priority" | "value" | "deadline" | "recent";

const statusLabels = {
    ABERTO: "ABERTO",
    SELECIONADO: "AGUARDANDO ACEITE",
    EM_ANDAMENTO: "EM ANDAMENTO",
    FINALIZADO: "FINALIZADO",
} as const;

const statusStep = {
    ABERTO: 1,
    SELECIONADO: 2,
    EM_ANDAMENTO: 3,
    FINALIZADO: 4,
} as const;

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
        driver: freight.driver,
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

export default function FleetStatus({ mode = "active" }: FleetStatusProps) {
    useRequireAuth("despachante");

    const router = useRouter();
    const [dispatches, setDispatches] = useState<FleetDispatch[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [sortOption, setSortOption] = useState<SortOption>(
        mode === "active" ? "priority" : "recent",
    );
    const [assigningCandidateId, setAssigningCandidateId] = useState<number | null>(
        null,
    );
    const [assignmentToConfirm, setAssignmentToConfirm] = useState<{
        freightId: number;
        candidate: FleetCandidate;
    } | null>(null);

    const loadDispatches = useCallback(async () => {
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

            setDispatches(
                dispatchesWithCandidates.filter((dispatch) =>
                    mode === "active"
                        ? dispatch.status !== "FINALIZADO"
                        : dispatch.status === "FINALIZADO",
                ),
            );
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Não foi possível carregar o status da frota.",
            );
        } finally {
            setIsLoading(false);
        }
    }, [mode]);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadDispatches();
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [loadDispatches]);

    function handleRefresh() {
        void loadDispatches();
    }

    const sortedDispatches = [...dispatches].sort((first, second) => {
        if (sortOption === "value") return second.value - first.value;
        if (sortOption === "deadline") return new Date(first.deadline).getTime() - new Date(second.deadline).getTime();
        if (sortOption === "recent") return second.id - first.id;

        return statusStep[first.status] - statusStep[second.status];
    });

    async function handleAssignDriver(freightId: number, driverId: number) {
        try {
            setAssigningCandidateId(driverId);

            const response = await selectFreightDriver(freightId, driverId);

            toast.success(response.message);
            setAssignmentToConfirm(null);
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
            router.replace("/login");
        } catch {
            toast.error("Não foi possível encerrar a sessão. Tente novamente.");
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
                        id: "active",
                        label: "FRETES ATIVOS",
                        active: mode === "active",
                        onClick: () => router.push("/despachante/ativos"),
                    },
                    {
                        id: "history",
                        label: "HISTÓRICO",
                        active: mode === "history",
                        onClick: () => router.push("/despachante/historico"),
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
                            <h1>{mode === "active" ? "FRETES ATIVOS" : "HISTÓRICO DE FRETES"}</h1>
                            <p>
                                {mode === "active"
                                    ? "> MONITORE CANDIDATURAS, ACEITES E ENTREGAS EM CURSO"
                                    : "> CONSULTE AS OPERAÇÕES JÁ FINALIZADAS"}
                            </p>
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
                        title={mode === "active" ? "NENHUM FRETE ATIVO" : "NENHUM FRETE FINALIZADO"}
                        description={
                            mode === "active"
                                ? "Publique um frete para acompanhar candidatos e atribuições."
                                : "Os fretes concluídos aparecerão aqui."
                        }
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
                    <>
                    {mode === "active" && (
                        <S.Summary aria-label="Resumo dos fretes ativos">
                            <span>ABERTOS: {dispatches.filter((item) => item.status === "ABERTO").length}</span>
                            <span>AGUARDANDO ACEITE: {dispatches.filter((item) => item.status === "SELECIONADO").length}</span>
                            <span>EM ANDAMENTO: {dispatches.filter((item) => item.status === "EM_ANDAMENTO").length}</span>
                        </S.Summary>
                    )}
                    <S.SortBar>
                        <label htmlFor="freight-sort">ORDENAR POR</label>
                        <S.SortSelect
                            id="freight-sort"
                            value={sortOption}
                            onChange={(event) => setSortOption(event.target.value as SortOption)}
                        >
                            {mode === "active" && <option value="priority">PRIORIDADE OPERACIONAL</option>}
                            <option value="value">MAIOR REMUNERAÇÃO</option>
                            <option value="deadline">PRAZO MAIS PRÓXIMO</option>
                            <option value="recent">{mode === "active" ? "MAIS RECENTES" : "FINALIZADOS MAIS RECENTES"}</option>
                        </S.SortSelect>
                    </S.SortBar>
                    <S.DispatchList>
                        {sortedDispatches.map((dispatch) => (
                            <S.DispatchCard key={dispatch.id}>
                                <S.DispatchCardHeader>
                                    <div>
                                        <S.DispatchId>
                                            ID DE DESPACHO: {dispatch.id}
                                        </S.DispatchId>

                                        <S.CargoType>{dispatch.cargoType}</S.CargoType>
                                    </div>

                                    <S.StatusBadge>{statusLabels[dispatch.status]}</S.StatusBadge>
                                </S.DispatchCardHeader>

                                <S.ProgressSteps $step={statusStep[dispatch.status]}>
                                    <span>PUBLICADO</span>
                                    <span>SELECIONADO</span>
                                    <span>EM ANDAMENTO</span>
                                    <span>FINALIZADO</span>
                                </S.ProgressSteps>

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

                                {mode === "active" && (
                                <S.CandidateRoster>
                                    <S.RosterTitle>ROSTER DE CANDIDATOS</S.RosterTitle>

                                    {dispatch.status === "ABERTO" && dispatch.candidates.length === 0 ? (
                                        <S.EmptyMessage>
                                            Nenhum motorista demonstrou interesse neste frete.
                                        </S.EmptyMessage>
                                    ) : dispatch.status !== "ABERTO" ? (
                                        <S.EmptyMessage>
                                            {dispatch.driver
                                                ? `MOTORISTA: ${dispatch.driver.name} — ${dispatch.driver.truckType}`
                                                : "Aguardando atualização do frete."}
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
                                                                setAssignmentToConfirm({
                                                                    freightId: dispatch.id,
                                                                    candidate,
                                                                })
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
                                    {dispatch.status === "ABERTO" && dispatch.candidates.length === 0 && (
                                        <S.EditButton
                                            type="button"
                                            onClick={() => router.push(`/despachante/fretes?editar=${dispatch.id}`)}
                                        >
                                            EDITAR FRETE
                                        </S.EditButton>
                                    )}
                                </S.CandidateRoster>
                                )}
                            </S.DispatchCard>
                        ))}
                    </S.DispatchList>
                    </>
                )}
            </S.Content>
            {assignmentToConfirm && (
                <S.ModalBackdrop>
                    <S.ConfirmationModal role="dialog" aria-modal="true" aria-labelledby="assignment-title">
                        <span className="material-icons" aria-hidden="true">person_add</span>
                        <h2 id="assignment-title">CONFIRMAR ATRIBUIÇÃO</h2>
                        <p>Deseja atribuir <strong>{assignmentToConfirm.candidate.name}</strong> a este frete?</p>
                        <S.ConfirmationDetails>
                            <span>CAMINHÃO: {assignmentToConfirm.candidate.truckType}</span>
                            <span>CAPACIDADE: {assignmentToConfirm.candidate.capacity.toLocaleString("pt-BR")} KG</span>
                        </S.ConfirmationDetails>
                        <small>O motorista deverá confirmar a atribuição antes do início da entrega.</small>
                        <S.ConfirmationActions>
                            <S.CancelConfirmationButton type="button" onClick={() => setAssignmentToConfirm(null)}>
                                CANCELAR
                            </S.CancelConfirmationButton>
                            <Button type="button" disabled={assigningCandidateId === assignmentToConfirm.candidate.id} onClick={() => void handleAssignDriver(assignmentToConfirm.freightId, assignmentToConfirm.candidate.id)}>
                                {assigningCandidateId === assignmentToConfirm.candidate.id ? "ATRIBUINDO..." : "CONFIRMAR MOTORISTA"}
                            </Button>
                        </S.ConfirmationActions>
                    </S.ConfirmationModal>
                </S.ModalBackdrop>
            )}
        </S.Page>
    );
}
