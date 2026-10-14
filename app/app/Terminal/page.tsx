"use client";

import { useRouter } from "next/navigation";
import DispatchTerminal from "@/src/features/company/pages/DispatchTerminal/DispatchTerminal";

export default function TerminalPage() {
  const router = useRouter();

  return (
    <DispatchTerminal
      onFleetStatusClick={() => {
        console.log("Status de frota ainda não implementado.");
      }}
      onLogout={() => router.push("/login")}
    />
  );
}