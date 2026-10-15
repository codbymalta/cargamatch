import React from "react";
import * as S from "./AppHeader.styles";
import type { AppHeaderProps } from "./AppHeader.types";

export const AppHeader: React.FC<AppHeaderProps> = ({
  brandIcon,
  navigation = [],
  primaryAction,
  account,
  onLogout,
}) => {
  return (
    <S.Header>
      <S.Brand>
        {brandIcon && (
          <S.BrandIcon aria-hidden="true">
            <span className="material-icons">{brandIcon}</span>
          </S.BrandIcon>
        )}

        <div>
          <S.BrandTitle>CARGAMATCH</S.BrandTitle>
          <S.BrandSub>REDE DE LOGÍSTICA</S.BrandSub>
        </div>
      </S.Brand>

      <S.Nav aria-label="Navegação principal">
        {navigation.map((item) => (
          <S.NavButton
            key={item.id}
            type="button"
            $active={item.active}
            onClick={item.onClick}
          >
            {item.label}
          </S.NavButton>
        ))}

        {primaryAction && (
          <S.PrimaryAction
            type="button"
            onClick={primaryAction.onClick}
          >
            {primaryAction.label}
          </S.PrimaryAction>
        )}
      </S.Nav>

      <S.HeaderActions>
        {account && (
          <S.AccountBadge>
            <span className="material-icons" aria-hidden="true">
              account_circle
            </span>

            <S.AccountText>
              <span>{account.label}</span>
              <strong>{account.value}</strong>
            </S.AccountText>
          </S.AccountBadge>
        )}

        {onLogout && (
          <S.LogoutButton
            type="button"
            onClick={onLogout}
            aria-label="Sair do sistema"
          >
            <span className="material-icons" aria-hidden="true">
              power_settings_new
            </span>
          </S.LogoutButton>
        )}
      </S.HeaderActions>
    </S.Header>
  );
};