import Image from "next/image";
import * as S from "./AppHeader.styles";

interface AppHeaderNavItem {
  id: string;
  label: string;
  onClick?: () => void;
  active?: boolean;
}

interface AppHeaderPrimaryAction {
  label: string;
  onClick?: () => void;
}

interface AppHeaderAccount {
  label: string;
  value: string;
}

interface AppHeaderProps {
  brandImageSrc?: string;
  logoutImageSrc?: string;
  navigation?: AppHeaderNavItem[];
  primaryAction?: AppHeaderPrimaryAction;
  account?: AppHeaderAccount;
  onLogout?: () => void;
}

export function AppHeader({
  brandImageSrc,
  logoutImageSrc,
  navigation = [],
  primaryAction,
  account,
  onLogout,
}: AppHeaderProps) {
  return (
    <S.Header>
      <S.Brand>
        {brandImageSrc && (
          <S.BrandIcon>
            <Image
              src={brandImageSrc}
              alt="Logo CargaMatch"
              width={28}
              height={28}
            />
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
            {logoutImageSrc ? (
              <Image
                src={logoutImageSrc}
                alt=""
                width={24}
                height={24}
              />
            ) : (
              <span className="material-icons" aria-hidden="true">
                power_settings_new
              </span>
            )}
          </S.LogoutButton>
        )}
      </S.HeaderActions>
    </S.Header>
  );
}