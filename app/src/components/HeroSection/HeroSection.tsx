"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/src/components/Button/Button";
import SectionHeader from "@/src/components/SectionHeader";
import * as S from "./HeroSection.styles";

interface HeroSectionProps {
  onLoginClick?: () => void;
}

type SystemStatus = "checking" | "online" | "offline";

export const HeroSection: React.FC<HeroSectionProps> = ({ onLoginClick }) => {
  const [systemStatus, setSystemStatus] = useState<SystemStatus>("checking");

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`);
        setSystemStatus(response.ok ? "online" : "offline");
      } catch {
        setSystemStatus("offline");
      }
    };

    void checkHealth();
    const interval = window.setInterval(() => void checkHealth(), 60_000);

    return () => window.clearInterval(interval);
  }, []);

  const badgeText = systemStatus === "online"
    ? "SISTEMA ONLINE"
    : systemStatus === "offline"
      ? "SISTEMA INDISPONÍVEL"
      : "VERIFICANDO SISTEMA...";

  return (
    <S.MainContent>
      <SectionHeader
        badgeText={badgeText}
        badgeStatus={systemStatus}
        title="REDE DE DESPACHO"
        highlightText="CARGAMATCH"
      />
      <S.StatusLog>
        <p>&gt; INICIALIZANDO CONEXÃO...</p>
        <p>&gt; CONECTANDO MOTORISTAS E EMPRESAS DE LOGÍSTICA.</p>
        <p>&gt; ACESSE O TERMINAL PARA COMEÇAR AS OPERAÇÕES.</p>
      </S.StatusLog>

      <S.Actions>
        <Button onClick={onLoginClick}>
          <Image src="/login.png" alt="Ícone de Login" width={20} height={20} />
          LOGIN
        </Button>
      </S.Actions>
    </S.MainContent>
  );
};
