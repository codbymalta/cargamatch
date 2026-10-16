import { apiClient } from "@/src/services/apiClient";
import type {
    ApiAssignedFreight,
    ApiFreight,
    ApiMessageResponse,
    ApiInterest,
    CreateFreightPayload,
} from "./freightApi.types";

export function createFreight(payload: CreateFreightPayload) {
    return apiClient<ApiMessageResponse>("/freights", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function listOpenFreights() {
    return apiClient<ApiFreight[]>("/freights");
}

export function registerInterest(freightId: number) {
    return apiClient<ApiMessageResponse>("/interests", {
        method: "POST",
        body: JSON.stringify({ freightId }),
    });
}
export function listAssignedFreights() {
    return apiClient<ApiAssignedFreight[]>("/freights/assigned");
}

export function confirmFreight(freightId: number) {
    return apiClient<ApiMessageResponse>(
        `/freights/${freightId}/confirm`,
        {
            method: "PATCH",
        },
    );
}

export function rejectFreight(freightId: number) {
    return apiClient<ApiMessageResponse>(
        `/freights/${freightId}/reject`,
        {
            method: "PATCH",
        },
    );
}

export function listMyInterests() {
    return apiClient<ApiInterest[]>("/interests/my");
}
