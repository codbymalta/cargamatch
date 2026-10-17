export interface FleetCandidate {
    id: string;
    name: string;
    location: string;
    status: string;
}

export interface FleetDispatch {
    id: string;
    cargoType: string;
    status: string;
    origin: string;
    destination: string;
    value: string;
    deadline: string;
    candidates: FleetCandidate[];
}

export interface FleetStatusProps {
    onDispatchClick: () => void;
    onNewDispatch: () => void;
    onAssignDriver?: (candidateId: string) => void;
    onLogout: () => void;
}
