import React from 'react';
import * as S from './SectionHeader.styles';

interface SectionHeaderProps {
    badgeText: string;
    title: string;
    highlightText?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
    badgeText,
    title,
    highlightText,
}) => {
    return (
        <div>
            <S.Badge>■ {badgeText}</S.Badge>
            <S.MainTitle> {title} {highlightText && <span>{highlightText}</span>}</S.MainTitle>
        </div>
    );
};