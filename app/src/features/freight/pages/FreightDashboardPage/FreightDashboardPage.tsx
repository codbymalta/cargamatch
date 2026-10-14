"use client";

import { FreightCard } from "@/src/components/FreightCard/FreightCard";
import { availableFreights } from "./FreightDashboardPage.data";
import {
    PageContainer,
    PageContent,
    PageHeader,
    PageSubtitle,
    PageTitle,
    RefreshButton,
    TitleIcon,
    TitleRow,
    FilterGrid,
    FiltersSection,
    ResultsSection,
} from "./FreightDashboardPage.styles";
import { TerminalPanel } from "@/src/components/TerminalPanel/TerminalPanel";
import { FormField } from "@/src/components/FormField/FormField";
import { Input } from "@/src/components/Input/Input";
import { useState } from "react";
import type { FreightFilters } from "./FreightDashboardPage.types";
import { EmptyState } from "@/src/components/EmptyState/EmptyState";
import { useRequireAuth } from "@/src/features/auth/hooks/useRequireAuth";
import { useRouter } from "next/navigation";
import AppHeader from "@/src/components/AppHeader";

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

    function handleLogout() {
        sessionStorage.removeItem("cargamatch_token");
        sessionStorage.removeItem("cargamatch_role");
        router.replace("/login");
    }

    const [filters, setFilters] = useState<FreightFilters>({
        origin: "",
        destination: "",
    });

    const filteredFreights = availableFreights.filter((freight) => {
        const originFilter = normalizeText(filters.origin);
        const destinationFilter = normalizeText(filters.destination);

        const matchesOrigin = normalizeText(freight.origin).includes(originFilter);
        const matchesDestination = normalizeText(freight.destination).includes(destinationFilter);

        return matchesOrigin && matchesDestination;
    });

    function updateFilter(
        field: keyof FreightFilters,
        value: string,
    ) {
        setFilters((currentFilters) => ({
            ...currentFilters,
            [field]: value,
        }));
    }

    function handleRefreshRadar() {
        setFilters({
            origin: "",
            destination: "",
        });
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
                    }
                ]}
                account={{
                    label: "ACESSO COMO",
                    value: "MOTORISTA",
                }}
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

                        LIMPAR FILTROS
                    </RefreshButton>
                </PageHeader>

                <FiltersSection>
                    <TerminalPanel title="FILTROS DE ROTA">
                        <FilterGrid>
                            <FormField
                                label="PONTO DE ORIGEM"
                                htmlFor="origin-filter"
                            >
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

                            <FormField
                                label="PONTO DE DESTINO"
                                htmlFor="destination-filter"
                            >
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
                    {filteredFreights.length > 0 ? (
                        filteredFreights.map((freight) => (
                            <FreightCard
                                key={freight.id}
                                freight={freight}
                                actionLabel="CANDIDATAR-SE AO FRETE"
                                onAction={() => {
                                    console.log("Solicitação:", freight.id);
                                }}
                            />
                        ))
                    ) : (
                        <EmptyState
                            icon={
                                <span className="material-icons">
                                    route
                                </span>
                            }
                            title="NENHUMA ROTA ENCONTRADA"
                            description="Ajuste os filtros para localizar outros fretes."
                        />
                    )}
                </ResultsSection>
            </PageContent>
        </PageContainer>
    );
}
