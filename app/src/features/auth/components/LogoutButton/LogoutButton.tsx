"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/src/components/Button/Button";
import { logoutSession } from "../../services/authApi";

export function LogoutButton() {
    const router = useRouter();

    async function handleLogout() {
        try {
            await logoutSession();
        } finally {
            router.replace("/login");
        }
    }

    return (
        <Button type="button" onClick={handleLogout}>
            ENCERRAR SESSÃO
        </Button>
    );
}
