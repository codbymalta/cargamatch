"use client";

import { EmptyStateAction, EmptyStateContainer, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "./EmptyState.styles";
import type { EmptyStateProps } from "./EmptyState.types";

export function EmptyState({
    title,
    description,
    icon,
    action,
    ...props
}: EmptyStateProps) {
    return (
        <EmptyStateContainer {...props}>
            {icon && <EmptyStateIcon>{icon}</EmptyStateIcon>}

            <EmptyStateTitle>{title}</EmptyStateTitle>
            
            {description && (
                <EmptyStateDescription>
                    {description}
                </EmptyStateDescription>
            )}

            {action && (
                <EmptyStateAction>
                    {action}
                </EmptyStateAction>
            )}
        </EmptyStateContainer>
    );
}
