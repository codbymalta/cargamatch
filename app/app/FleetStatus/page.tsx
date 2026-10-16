"use client";

import { useRouter } from "next/navigation";
import FleetStatus from "@/src/features/company/pages/FleetStatus/FleetStatus";

export default function FleetStatusPage() {
    const router = useRouter();

    return (
        <FleetStatus
        onDispatchClick={() => router.push("/Terminal")}
        onNewDispatch={() => router.push("/Terminal")}
        onAssignDriver={(candidateId) => {
            console.log(`Atribuir motorista ao candidato: ${candidateId}`);
        }}
        onLogout={() => router.push("/login")}
    />
    );
}