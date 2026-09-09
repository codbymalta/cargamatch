import type { FreightStatus } from "@/src/features/freight/types/Freight.types";

export interface FreightCardData {
    id: number;
    cargoType: string;
    status: FreightStatus;
    companyName?: string;
    origin: string;
    destination: string;
    value: number;
    deadline: string;
}

export interface FreightCardProps {
    freight: FreightCardData;

    actionLabel?: string;
    onAction?: () => void;
}