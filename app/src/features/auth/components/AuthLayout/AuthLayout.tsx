import type { AuthLayoutProps } from "./AuthLayout.types";
import { AuthContainer } from "./AuthLayout.styles";
import { AuthCard } from "./AuthLayout.styles";

export function AuthLayout({
    children,
    size,
}: AuthLayoutProps) {
    return (
        <AuthContainer>
            <AuthCard $size={size}>
                {children}
            </AuthCard>
        </AuthContainer>
    );
}