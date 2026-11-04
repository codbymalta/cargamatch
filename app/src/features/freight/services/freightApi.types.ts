export type ApiFreightStatus =
    | "ABERTO"
    | "SELECIONADO"
    | "EM_ANDAMENTO"
    | "FINALIZADO";

export type ApiAssignedFreight = Omit<ApiFreight, "status"> & {
    status: Extract<ApiFreightStatus, "SELECIONADO" | "EM_ANDAMENTO">;
};

export interface ApiDispatcher {
    id: number;
    companyName: string;
}

export interface ApiFreight {
    id: number;
    origin: string;
    destination: string;
    cargoType: string;
    containerType: string;
    containerQuantity: number;
    weight: number;
    value: number;
    deadline: string;
    status: ApiFreightStatus;
    dispatcher: ApiDispatcher;
}

export interface CreateFreightPayload {
    origin: string;
    destination: string;
    cargoType: string;
    containerType: string;
    containerQuantity: number;
    weight: number;
    value: number;
    deadline: string;
}

export interface ApiMessageResponse {
    message: string;
}

export type ApiFreightMessageResponse = ApiMessageResponse & {
    freight: ApiDispatcherFreight;
};

export type ApiInterestStatus =
    | "PENDENTE"
    | "ACEITO"
    | "RECUSADO"
    | "CANCELADO";

export interface ApiInterest {
    id: number;
    freightId: number;
    status: ApiInterestStatus;
    createdAt: string;
    freight: ApiFreight;
}

export interface ApiDriver {
    id: number;
    name: string;
    city: string;
    truckType: string;
    capacity: number;
}

export interface ApiDispatcherFreight {
    id: number;
    origin: string;
    destination: string;
    cargoType: string;
    containerType: string;
    containerQuantity: number;
    weight: number;
    value: number;
    deadline: string;
    status: ApiFreightStatus;
    driver: ApiDriver | null;
}

export interface ApiFreightInterest {
    id: number;
    freightId: number;
    driverId: number;
    status: ApiInterestStatus;
    driver: ApiDriver;
}

export interface ApiFreightInterestsResponse {
    freight: ApiDispatcherFreight;
    interests: ApiFreightInterest[];
}
