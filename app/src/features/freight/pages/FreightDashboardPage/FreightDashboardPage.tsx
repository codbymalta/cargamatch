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
 } from "./FreightDashboardPage.styles";
import { TerminalPanel } from "@/src/components/TerminalPanel/TerminalPanel";
import { FormField } from "@/src/components/FormField/FormField";
import { Input } from "@/src/components/Input/Input";

export default function FreightDashboardPage() {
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

                    <RefreshButton type="button">
                        <span className="material-icons" aria-hidden="true">
                            refresh
                        </span>

                        ATUALIZAR RADAR
                    </RefreshButton>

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
                                    />
                                </FormField>
                            </FilterGrid>
                        </TerminalPanel>
                    </FiltersSection>
                </PageHeader>

                {availableFreights.map((freight) => (
                    <FreightCard
                        key={freight.id}
                        freight={freight}
                        actionLabel="SOLICITAR ATRIBUIÇÃO"
                        onAction={() => {
                            console.log("Solicitação:", freight.id);
                        }}
                    />
                ))}
            </PageContent>
        </PageContainer>
    );
}