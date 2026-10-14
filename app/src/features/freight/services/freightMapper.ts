import type { FreightCardData } from "@/src/components/FreightCard/FreightCard.types";
import type { AssignedFreight } from "../pages/ActiveJobsPage/components/AssignmentsPanel/AssignmentsPanel.types";
import type {
    ApiAssignedFreight,
    ApiFreight,
} from "./freightApi.types";
import type { ApplicationData } from "../pages/ActiveJobsPage/components/ApplicationsPanel/ApplicationsPanel.types";
import type { ApiInterest } from "./freightApi.types";
const deadlineFormatter = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC",
});

const registrationDateFormatter = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC",
});
export function toFreightCardData(
    freight: ApiFreight,
): FreightCardData {
    return {
        id: freight.id,
        cargoType: freight.cargoType,
        status: "ABERTO",
        companyName: freight.dispatcher.companyName,
        origin: freight.origin,
        destination: freight.destination,
        value: freight.value,
        deadline: deadlineFormatter.format(new Date(freight.deadline)),
    };
}

export function toAssignedFreight(
    freight: ApiAssignedFreight,
): AssignedFreight {
    return {
        id: freight.id,
        origin: freight.origin,
        destination: freight.destination,
        cargoType: freight.cargoType,
        containerType: freight.containerType,
        containerQuantity: freight.containerQuantity,
        weight: freight.weight,
        value: freight.value,
        deadline: freight.deadline,
        status: freight.status,
        dispatcher: {
            companyName: freight.dispatcher.companyName,
        },
    };
}

export function toApplicationData(
    interest: ApiInterest,
): ApplicationData {
    const applicationStatus =
        interest.status === "ACEITO"
            ? "SELECIONADO"
            : interest.status;

    return {
        id: interest.id,
        freightId: interest.freightId,
        dispatcherName: interest.freight.dispatcher.companyName,
        cargoType: interest.freight.cargoType,
        origin: interest.freight.origin,
        destination: interest.freight.destination,
        value: interest.freight.value,
        registeredAt: registrationDateFormatter.format(
            new Date(interest.createdAt),
        ),
        status: applicationStatus,
    };
}