"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/src/components/Button/Button";

export function LogoutButton() {
    const router = useRouter();

    function handleLogout() {
        sessionStorage.removeItem("cargamatch_token");
        sessionStorage.removeItem("cargamatch_role");

        router.replace("/login");
    }

    return (
        <Button type="button" onClick={handleLogout}>
            ENCERRAR SESSÃO
        </Button>
    );
}