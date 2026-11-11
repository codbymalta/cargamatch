"use client";

import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { Button } from "@/src/components/Button/Button";
import { logoutSession } from "../../services/authApi";

export function LogoutButton() {
    const router = useRouter();

    async function handleLogout() {
        try {
            await logoutSession();
            router.replace("/login");
        } catch {
            toast.error("Não foi possível encerrar a sessão. Tente novamente.");
        }
    }

    return (
        <Button type="button" onClick={handleLogout}>
            ENCERRAR SESSÃO
        </Button>
    );
}
