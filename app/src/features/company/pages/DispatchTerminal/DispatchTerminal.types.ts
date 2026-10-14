export interface DispatchFormData {
    origin: string;
    destination: string;
    cargoType: string;
    payment: string;
    deliveryDeadline: string;
}

export interface DispatchTerminalProps {
    onFleetStatusClick?: () => void;
    onLogout?: () => void;
}