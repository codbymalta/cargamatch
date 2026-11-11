"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import AppHeader from "@/src/components/AppHeader";
import { EmptyState } from "@/src/components/EmptyState/EmptyState";
import { FormField } from "@/src/components/FormField/FormField";
import { FreightCard } from "@/src/components/FreightCard/FreightCard";
import type { FreightCardData } from "@/src/components/FreightCard/FreightCard.types";
import { Input } from "@/src/components/Input/Input";
import { LoadingState } from "@/src/components/LoadingState/LoadingState";
import { TerminalPanel } from "@/src/components/TerminalPanel/TerminalPanel";
import { useRequireAuth } from "@/src/features/auth/hooks/useRequireAuth";
import { logoutSession } from "@/src/features/auth/services/authApi";
import { listOpenFreights, registerInterest } from "@/src/features/freight/services/freightApi";
import { toFreightCardData } from "@/src/features/freight/services/freightMapper";
import type { FreightFilters } from "./FreightDashboardPage.types";
import {
    FilterGrid,
    FiltersSection,
    PageContainer,
    PageContent,
    PageHeader,
    PageSubtitle,
    PageTitle,
    RefreshButton,
    ResultsSection,
    TitleIcon,
    TitleRow,
} from "./FreightDashboardPage.styles";

function normalizeText(value: string) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

export default function FreightDashboardPage() {
    useRequireAuth("motorista");

    const router = useRouter();
    const [filters, setFilters] = useState<FreightFilters>({
        origin: "",
        destination: "",
    });
    const [freights, setFreights] = useState<FreightCardData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [requestedFreightIds, setRequestedFreightIds] = useState<number[]>([]);

    async function loadFreights() {
        try {
            const apiFreights = await listOpenFreights();

            setFreights(apiFreights.map(toFreightCardData));
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Não foi possível carregar os fretes.",
            );
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadFreights();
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

    async function handleInterest(freightId: number) {
        try {
            await registerInterest(freightId);
            setRequestedFreightIds((currentIds) => [...currentIds, freightId]);
            toast.success("Solicitação enviada com sucesso.");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Não foi possível solicitar a atribuição.",
            );
        }
    }

    const filteredFreights = freights.filter((freight) => {
        const originFilter = normalizeText(filters.origin);
        const destinationFilter = normalizeText(filters.destination);

        return (
            normalizeText(freight.origin).includes(originFilter) &&
            normalizeText(freight.destination).includes(destinationFilter)
        );
    });

    function updateFilter(field: keyof FreightFilters, value: string) {
        setFilters((currentFilters) => ({
            ...currentFilters,
            [field]: value,
        }));
    }

    function handleRefreshRadar() {
        setFilters({ origin: "", destination: "" });
        setIsLoading(true);
        setErrorMessage("");

        void loadFreights();
    }

    return (
        <PageContainer>
            <AppHeader
                brandIcon="local_shipping"
                navigation={[
                    {
                        id: "freights",
                        label: "PAINEL DE FRETES",
                        active: true,
                        onClick: () => router.push("/motorista/fretes"),
                    },
                    {
                        id: "jobs",
                        label: "TRABALHOS ATIVOS",
                        onClick: () => router.push("/motorista/trabalhos"),
                    },
                ]}
                account={{ label: "FUNÇÃO ATIVA", value: "MOTORISTA" }}
                onLogout={handleLogout}
            />

            <PageContent>
                <PageHeader>
                    <div>
                        <TitleRow>
                            <TitleIcon className="material-icons" aria-hidden="true">
                                send
                            </TitleIcon>
                            <PageTitle>PAINEL DE FRETES</PageTitle>
                        </TitleRow>
                        <PageSubtitle>
                            &gt; ESCANEANDO ROTAS DISPONÍVEIS...
                        </PageSubtitle>
                    </div>

                    <RefreshButton type="button" onClick={handleRefreshRadar}>
                        <span className="material-icons" aria-hidden="true">
                            filter_alt_off
                        </span>
                        ATUALIZAR RADAR
                    </RefreshButton>
                </PageHeader>

                <FiltersSection>
                    <TerminalPanel title="FILTROS DE ROTA">
                        <FilterGrid>
                            <FormField label="PONTO DE ORIGEM" htmlFor="origin-filter">
                                <Input
                                    id="origin-filter"
                                    type="search"
                                    placeholder="Digite a cidade..."
                                    value={filters.origin}
                                    onChange={(event) =>
                                        updateFilter("origin", event.target.value)
                                    }
                                />
                            </FormField>

                            <FormField label="PONTO DE DESTINO" htmlFor="destination-filter">
                                <Input
                                    id="destination-filter"
                                    type="search"
                                    placeholder="Digite a cidade..."
                                    value={filters.destination}
                                    onChange={(event) =>
                                        updateFilter("destination", event.target.value)
                                    }
                                />
                            </FormField>
                        </FilterGrid>
                    </TerminalPanel>
                </FiltersSection>

                <ResultsSection aria-live="polite">
                    {isLoading ? (
                        <LoadingState message="CARREGANDO FRETES..." />
                    ) : errorMessage ? (
                        <EmptyState
                            icon={<span className="material-icons">error_outline</span>}
                            title="FALHA AO CARREGAR FRETES"
                            description={errorMessage}
                        />
                    ) : filteredFreights.length > 0 ? (
                        filteredFreights.map((freight) => {
                            const hasRequestedInterest = requestedFreightIds.includes(
                                freight.id,
                            );

                            return (
                                <FreightCard
                                    key={freight.id}
                                    freight={freight}
                                    actionLabel={
                                        hasRequestedInterest
                                            ? undefined
                                            : "SOLICITAR ATRIBUIÇÃO"
                                    }
                                    onAction={
                                        hasRequestedInterest
                                            ? undefined
                                            : () => void handleInterest(freight.id)
                                    }
                                />
                            );
                        })
                    ) : (
                        <EmptyState
                            icon={<span className="material-icons">route</span>}
                            title="NENHUMA ROTA ENCONTRADA"
                            description="Ajuste os filtros para localizar outros fretes."
                        />
                    )}
                </ResultsSection>
            </PageContent>
        </PageContainer>
    );
}
