"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { UserRole } from "../types/auth.types";

export function useRequireAuth(expectedRole: UserRole) {
    const router = useRouter();

    useEffect(() => {
        const token = sessionStorage.getItem("cargamatch_token");
        const role = sessionStorage.getItem("cargamatch_role");

        if (!token || role !== expectedRole) {
            router.replace("/login");
        }
    }, [expectedRole, router]);
}