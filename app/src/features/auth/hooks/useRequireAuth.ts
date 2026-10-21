"use client";

import { useEffect } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import type { UserRole } from "../types/auth.types";
import { getSession } from "../services/authApi";
import { ApiError } from "@/src/services/apiClient";

export function useRequireAuth(expectedRole: UserRole) {
    const router = useRouter();

    useEffect(() => {
        let isActive = true;

        async function validateSession() {
            try {
                const session = await getSession();

                if (isActive && session.role !== expectedRole) {
                    router.replace("/login");
                }
            } catch (error) {
                if (
                    isActive &&
                    error instanceof ApiError &&
                    (error.status === 401 || error.status === 403)
                ) {
                    router.replace("/login");
                    return;
                }

                if (isActive) {
                    toast.error("Não foi possível validar sua sessão. Tente novamente.");
                }
            }
        }

        void validateSession();

        return () => {
            isActive = false;
        };
    }, [expectedRole, router]);
}
