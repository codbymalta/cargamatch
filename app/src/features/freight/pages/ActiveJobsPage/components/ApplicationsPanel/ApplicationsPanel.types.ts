export type ApplicationStatus =
    | "PENDENTE"
    | "SELECIONADO"
    | "RECUSADO"
    | "CANCELADO";

export interface ApplicationData {
    id: number;
    freightId: number;
    dispatcherName?: string;
    cargoType: string;
    origin: string;
    destination: string;
    value: number;
    registeredAt: string;
    status: ApplicationStatus;
}

export interface ApplicationsPanelProps {
    applications: ApplicationData[];
    isLoading?: boolean;
    pendingRemovalId?: number | null;
    onRemoveCancelled?: (applicationId: number) => void;
}
