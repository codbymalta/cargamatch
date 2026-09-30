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

    function normalizeText(value: string) {
        return value
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }

export default function FreightDashboardPage() {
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
                            refresh
                        </span>

                        ATUALIZAR RADAR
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
                                actionLabel="SOLICITAR ATRIBUIÇÃO"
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
