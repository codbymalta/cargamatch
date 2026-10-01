import React from 'react';
import * as S from './AppHeader.styles';
import { AppPageModule } from 'next/dist/server/route-modules/app-page/module.compiled';

interface AppHeaderProps {
    onTerminalClick?: () => void;
    onRegisterClick?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
    onTerminalClick,
    onRegisterClick,
}) => {
    return (
        <S.Header>
            <div>
                <S.BrandTitle>CARGAMATCH</S.BrandTitle>
                <S.BrandSub>REDE DE LOGÍSTICA</S.BrandSub>
            </div>

        <S.Nav>
            <S.NavLink href="#terminal" onClick={onTerminalClick}>TERMINAL</S.NavLink>
            <S.BtnPrimary onClick={onRegisterClick}>REGISTRAR</S.BtnPrimary>
        </S.Nav>

        </S.Header>
    );
};