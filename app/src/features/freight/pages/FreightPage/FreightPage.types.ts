import type { FreightStatus } from "../../types/Freight.types";

export interface Freight {
    origin: string;
    destination: string;
    cargoType: string;
    containerType: string;
    weight: number;
    value: number;
    deadline: string;
    status: FreightStatus;
    dispatcherId: number;
}

export interface FreightFormData {
    origin: string;
    destination: string;
    cargoType: string;
    containerType: string;
    weight: number;
    value: number;
    deadline: string;
}

export interface listFreight {
    id: true;
    companyName: true;
    cnpj: true;
    email: true;
    phone: true;
    createdAt: true;
    updatedAt: true;
}