import { useState } from "react";
import { RoleSelector } from "../../components/RoleSelector/RoleSelector";
import type { UserRole } from "../LoginPage/LoginPage.types";

export default function RegisterPage() {
    const [role, setRole] = useState<UserRole>("motorista");

    return(
        <main>
            <h1>NOVO REGISTRO</h1>

            <RoleSelector value= {role} onChange={setRole} />
            </main>
    );
}