export type AssignmentStatus = "SELECIONADO" | "FECHADO";

export interface AssignedFreight {
    id: number;
    origin: string;
    destination: string;
    cargoType: string;
    containerType: string;
    containerQuantity: number;
    weight: number;
    value: number;
    deadline: string;
    status: AssignmentStatus;
    dispatcher: {
        companyName: string;
    };
}

export interface AssignmentsPanelProps {
    assignments: AssignedFreight[];
    isLoading?: boolean;
    pendingAssignmentId?: number | null;
    onAccept: (assignmentId: number) => void | Promise<void>;
    onReject: (assignmentId: number) => void | Promise<void>;
}