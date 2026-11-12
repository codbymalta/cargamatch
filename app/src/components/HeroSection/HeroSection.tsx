"use client";

import React, { useCallback, useEffect, useState } from "react";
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
  const [lastCheckedAt, setLastCheckedAt] = useState<Date | null>(null);

  const checkHealth = useCallback(async () => {
    setSystemStatus("checking");

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        throw new Error("API URL is not configured");
      }

      const response = await fetch(String(apiUrl) + "/health", {
        cache: "no-store",
      });
      setSystemStatus(response.ok ? "online" : "offline");
    } catch {
      setSystemStatus("offline");
    } finally {
      setLastCheckedAt(new Date());
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => void checkHealth(), 0);
    const interval = window.setInterval(() => void checkHealth(), 60_000);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(interval);
    };
  }, [checkHealth]);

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
      <S.StatusPanel aria-live="polite" $status={systemStatus}>
        <S.StatusTitle>
          {systemStatus === "online"
            ? "REDE OPERACIONAL"
            : systemStatus === "offline"
              ? "SISTEMA EM MANUTENÇÃO"
              : "VERIFICANDO CONEXÃO"}
        </S.StatusTitle>
        <S.StatusDescription>
          {systemStatus === "online"
            ? "A API está conectada e pronta para receber operações."
            : systemStatus === "offline"
              ? "Não foi possível conectar à plataforma agora. Tente atualizar o status."
              : "Consultando a disponibilidade da plataforma."}
        </S.StatusDescription>
        <S.StatusFooter>
          <S.StatusMeta>
            {lastCheckedAt
              ? "Última verificação: " + lastCheckedAt.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
              })
              : "Aguardando a primeira verificação."}
          </S.StatusMeta>
          <S.RefreshButton
            type="button"
            onClick={() => void checkHealth()}
            disabled={systemStatus === "checking"}
          >
            {systemStatus === "checking" ? "VERIFICANDO..." : "ATUALIZAR STATUS"}
          </S.RefreshButton>
        </S.StatusFooter>
      </S.StatusPanel>

      <S.Actions>
        <Button onClick={onLoginClick}>
          <Image src="/login.png" alt="Ícone de Login" width={20} height={20} />
          LOGIN
        </Button>
      </S.Actions>
    </S.MainContent>
  );
};
