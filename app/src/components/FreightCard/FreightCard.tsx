"use client";

import { StatusBadge } from "../StatusBadge/StatusBadge";
import { Button } from "../Button/Button";
import type { FreightCardProps } from "./FreightCard.types";
import {
  ActionContainer,
  CardHeader,
  CargoTitle,
  CompanyName,
  DetailGroup,
  DetailLabel,
  DetailValue,
  FreightCardContainer,
  FreightDetails,
  FreightId,
  FreightSummary,
  PriceValue,
} from "./FreightCard.styles";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function FreightCard({
    freight,
    actionLabel,
    onAction,
}: FreightCardProps) {
    const {
        id,
        cargoType,
        status,
        companyName,
        origin,
        destination,
        value,
        deadline,
    } = freight;

    return (
    <FreightCardContainer>
        <CardHeader>
        <FreightId>ID: {id}</FreightId>

        <StatusBadge variant="warning">
            {status}
        </StatusBadge>
        </CardHeader>

        <FreightSummary>
        <CargoTitle>{cargoType}</CargoTitle>

        <CompanyName>
            {companyName ?? "DESPACHANTE DESCONHECIDO"}
        </CompanyName>
        </FreightSummary>

        <FreightDetails>
        <DetailGroup>
            <DetailLabel>ROTA</DetailLabel>
            <DetailValue>
            {origin} → {destination}
            </DetailValue>
        </DetailGroup>

        <DetailGroup>
            <DetailLabel>PRAZO</DetailLabel>
            <DetailValue>{deadline}</DetailValue>
        </DetailGroup>

        <DetailGroup>
            <DetailLabel>REMUNERAÇÃO</DetailLabel>
            <PriceValue>{currencyFormatter.format(value)}</PriceValue>
        </DetailGroup>
        </FreightDetails>

        {actionLabel && onAction && (
        <ActionContainer>
            <Button type="button" onClick={onAction}>
            {actionLabel}
            </Button>
        </ActionContainer>
        )}
    </FreightCardContainer>
    );
}