import type { ProgressBarProps } from "./ProgressBar.types";
import { ProgressFill, ProgressTrack } from "./ProgressBar.styles";


export function ProgressBar({ value }: ProgressBarProps) {

    const safeValue = Math.min(100, Math.max(0, value));

    return (
        <ProgressTrack>
            <ProgressFill $value={safeValue} />
        </ProgressTrack>
    );
}