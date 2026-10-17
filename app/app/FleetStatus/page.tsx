"use client";

import { useRouter } from "next/navigation";
import FleetStatus from "@/src/features/company/pages/FleetStatus/FleetStatus";

export default function FleetStatusPage() {
  const router = useRouter();

  return (
    <FleetStatus
      onDispatchClick={() => router.push("/terminal")}
      onNewDispatch={() => router.push("/terminal")}
      onAssignDriver={(candidateId: string) => {
        console.log("Atribuir motorista:", candidateId);
      }}
      onLogout={() => router.push("/login")}
    />
  );
}
