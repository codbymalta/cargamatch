import { apiClient } from "@/src/services/apiClient";
import type {
    ApiAssignedFreight,
    ApiFreight,
    ApiMessageResponse,
    ApiInterest,
    ApiDispatcherFreight,
    ApiFreightMessageResponse,
    ApiFreightInterestsResponse,
    CreateFreightPayload,
} from "./freightApi.types";

export function createFreight(payload: CreateFreightPayload) {
    return apiClient<ApiMessageResponse>("/freights", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function updateFreight(freightId: number, payload: CreateFreightPayload) {
    return apiClient<ApiFreightMessageResponse>(`/freights/${freightId}`, {
        method: "PATCH",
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

export function completeFreight(freightId: number) {
    return apiClient<ApiMessageResponse>(
        `/freights/${freightId}/complete`,
        {
            method: "PATCH",
        },
    );
}

export function listMyInterests() {
    return apiClient<ApiInterest[]>("/interests/my");
}

export function removeCancelledInterest(interestId: number) {
    return apiClient<ApiMessageResponse>(`/interests/${interestId}`, {
        method: "DELETE",
    });
}

export function listDispatcherFreights() {
    return apiClient<ApiDispatcherFreight[]>("/freights/my");
}

export function listFreightInterests(freightId: number) {
    return apiClient<ApiFreightInterestsResponse>(
        `/interests/freight/${freightId}`,
    );
}

export function selectFreightDriver(freightId: number, driverId: number) {
    return apiClient<ApiMessageResponse>(
        `/freights/${freightId}/select-driver`,
        {
            method: "PATCH",
            body: JSON.stringify({ driverId }),
        },
    );
}
