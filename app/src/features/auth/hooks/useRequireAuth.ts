"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { UserRole } from "../types/auth.types";
import { getSession } from "../services/authApi";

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
            } catch {
                if (isActive) {
                    router.replace("/login");
                }
            }
        }

        void validateSession();

        return () => {
            isActive = false;
        };
    }, [expectedRole, router]);
}
