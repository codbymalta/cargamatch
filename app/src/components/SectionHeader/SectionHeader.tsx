import React from "react";
import * as S from "./SectionHeader.styles";

interface SectionHeaderProps {
  badgeText: string;
  title: string;
  highlightText?: string;
  badgeStatus?: "checking" | "online" | "offline";
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badgeText,
  title,
  highlightText,
  badgeStatus = "checking",
}) => (
  <div>
    <S.Badge $status={badgeStatus}>■ {badgeText}</S.Badge>
    <S.MainTitle>
      {title} {highlightText && <span>{highlightText}</span>}
    </S.MainTitle>
  </div>
);
