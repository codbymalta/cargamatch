"use client";

import { LoadingMessage, LoadingSpinner, LoadingStateContainer, } from "./LoadingState.styles";
import type { LoadingStateProps } from "./LoadingState.types";

export function LoadingState({
    message = "CARREGANDO DADOS...",
    ...props
}: LoadingStateProps) {
    return (
        <LoadingStateContainer
            role="status"
            aria-live="polite"
            {...props}
        >

            <LoadingSpinner aria-hidden="true" />

            <LoadingMessage>
                {message}
            </LoadingMessage>

        </LoadingStateContainer>
    );
}