import React from 'react';
import Image from 'next/image';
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
                    <Image
                        src="/login.png"
                        alt="Ícone de Login"
                        width={20}
                        height={20}
                    />
                    LOGIN
                </Button>
            </S.Actions>
        </S.MainContent>
    );
};
