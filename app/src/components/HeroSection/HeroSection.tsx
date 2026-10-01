import React from 'react';
import { Button } from '@/src/components/Button/Button';
import SectionHeader from '@/src/components/SectionHeader';
import * as S from './HeroSection.styles';

interface HeroSectionProps {
    onLoginClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onLoginClick}) => {
    return (
        <S.MainContent>
            <SectionHeader badgeText="SISTEMA ONLINE" title="REDE DE DESPACHO" highlightText="CARGAMATCH"/>
            <S.StatusLog>
                <p>&gt; INICIALIZANDO CONEXÃO... </p>
                <p>&gt; CONECTANDO MOTORISTAS E EMPRESAS DE LOGÍSTICA.</p>
                <p>&gt; ACESSE O TERMINAL PARA COMEÇAR AS OPERAÇÕES.</p>
            </S.StatusLog>

            <S.Actions>
                <Button onClick={onLoginClick}>
                    <img src="/login.png" alt="Ícone de Login" />
                    LOGIN
                </Button>
            </S.Actions>
        </S.MainContent>
    );
};