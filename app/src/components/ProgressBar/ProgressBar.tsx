import type { ProgressBarProps } from "./ProgressBar.types";
import { ProgressFill, ProgressTrack } from "./ProgressBar.styles";


export function ProgressBar({ value }: ProgressBarProps) {

    const safeValue = Math.min(100, Math.max(0, value));

    return (
        <ProgressTrack
            role="progressbar"
            aria-label="Progresso"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={safeValue}
        >
            <ProgressFill $value={safeValue} />
        </ProgressTrack>
    );
}