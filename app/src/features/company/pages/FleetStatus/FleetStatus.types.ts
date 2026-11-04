import type {
    ApiDriver,
    ApiFreightStatus,
    ApiInterestStatus,
} from "@/src/features/freight/services/freightApi.types";

export interface FleetCandidate {
    id: number;
    name: string;
    location: string;
    truckType: string;
    capacity: number;
    status: ApiInterestStatus;
}

export interface FleetDispatch {
    id: number;
    cargoType: string;
    status: ApiFreightStatus;
    origin: string;
    destination: string;
    value: number;
    deadline: string;
    driver: ApiDriver | null;
    candidates: FleetCandidate[];
}
