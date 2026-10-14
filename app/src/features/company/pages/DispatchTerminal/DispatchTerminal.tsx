"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import AppHeader from "@/src/components/AppHeader";
import { Button } from "@/src/components/Button/Button";
import { FormField } from "@/src/components/FormField/FormField";
import { Input } from "@/src/components/Input/Input";
import { ProgressBar } from "@/src/components/ProgressBar/ProgressBar";
import { Select } from "@/src/components/Select/Select";
import type {
  DispatchFormData,
  DispatchTerminalProps,
} from "./DispatchTerminal.types";
import * as S from "./DispatchTerminal.styles";

const initialFormData: DispatchFormData = {
  origin: "",
  destination: "",
  cargoType: "",
  payment: "",
  deliveryDeadline: "",
};

export default function DispatchTerminal({
  onFleetStatusClick,
  onLogout,
}: DispatchTerminalProps) {
  const [formData, setFormData] =
    useState<DispatchFormData>(initialFormData);

  function updateField<K extends keyof DispatchFormData>(
    field: K,
    value: DispatchFormData[K],
  ) {
    setFormData((currentData) => ({
      ...currentData,
      [field]: value,
    }));
  }

  const values = Object.values(formData);

  const filledFields = values.filter(
    (value) => value.trim() !== "",
  ).length;

  const progress = Math.round((filledFields / values.length) * 100);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    console.log("Carga pronta para transmissão:", formData);
  }

  function handleAbort() {
    setFormData(initialFormData);
  }

  return (
    <S.Page>
      <AppHeader
        brandImageSrc="/icon-driver.png"
        logoutImageSrc="/login.png"
        navigation={[
          {
            id: "dispatch",
            label: "DESPACHAR CARGA",
            active: true,
          },
          {
            id: "fleet",
            label: "STATUS DE FROTA",
            onClick: onFleetStatusClick,
          },
        ]}
        account={{
          label: "FUNÇÃO ATIVA",
          value: "EMPRESA",
        }}
        onLogout={onLogout}
      />

      <S.Content>
        <S.PageIntro>
          <S.IntroIcon>
            <Image
              src="/icon-dispatcher.png"
              alt=""
              width={48}
              height={48}
            />
          </S.IntroIcon>

          <div>
            <h1>TERMINAL DE DESPACHO</h1>
            <p>&gt; INSIRA PARÂMETROS DE CARGA PARA TRANSMISSÃO</p>
          </div>
        </S.PageIntro>

        <S.Divider />

        <S.FormPanel onSubmit={handleSubmit}>
          <S.IntegrityHeader>
            <span>INTEGRIDADE DE DADOS</span>
            <strong>{progress}%</strong>
          </S.IntegrityHeader>

          <S.ProgressFrame>
            <ProgressBar value={progress} />
          </S.ProgressFrame>

          <S.FormSection>
            <S.FieldGrid>
              <FormField label="PONTO DE ORIGEM" htmlFor="origin">
                <Input
                  id="origin"
                  name="origin"
                  placeholder="CIDADE, ESTADO"
                  value={formData.origin}
                  onChange={(event) =>
                    updateField("origin", event.target.value)
                  }
                  required
                />
              </FormField>

              <FormField label="PONTO DE DESTINO" htmlFor="destination">
                <Input
                  id="destination"
                  name="destination"
                  placeholder="CIDADE, ESTADO"
                  value={formData.destination}
                  onChange={(event) =>
                    updateField("destination", event.target.value)
                  }
                  required
                />
              </FormField>
            </S.FieldGrid>
          </S.FormSection>

          <S.FormSection>
            <FormField
              label="CLASSIFICAÇÃO DE CARGA"
              htmlFor="cargoType"
            >
              <Select
                id="cargoType"
                name="cargoType"
                value={formData.cargoType}
                onChange={(event) =>
                  updateField("cargoType", event.target.value)
                }
                required
              >
                <option value="" disabled>
                  SELECIONE TIPO DE CARGA
                </option>
                <option value="carga-geral">CARGA GERAL</option>
                <option value="refrigerada">CARGA REFRIGERADA</option>
                <option value="container">CONTAINER</option>
                <option value="perigosa">CARGA PERIGOSA</option>
              </Select>
            </FormField>
          </S.FormSection>

          <S.FormSection>
            <S.FieldGrid>
              <FormField label="REMUNERAÇÃO (R$)" htmlFor="payment">
                <Input
                  id="payment"
                  name="payment"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={formData.payment}
                  onChange={(event) =>
                    updateField("payment", event.target.value)
                  }
                  required
                />
              </FormField>

              <FormField
                label="PRAZO DE ENTREGA"
                htmlFor="deliveryDeadline"
              >
                <Input
                  id="deliveryDeadline"
                  name="deliveryDeadline"
                  type="date"
                  value={formData.deliveryDeadline}
                  onChange={(event) =>
                    updateField("deliveryDeadline", event.target.value)
                  }
                  required
                />
              </FormField>
            </S.FieldGrid>
          </S.FormSection>

          <S.FormActions>
            <Button type="submit">
              <Image
                src="/icon-arrow.png"
                alt=""
                width={20}
                height={20}
              />
              TRANSMITIR PARA REDE
            </Button>

            <S.AbortButton type="button" onClick={handleAbort}>
              <Image
                src="/icon-abort.png"
                alt=""
                width={20}
                height={20}
              />
              ABORTAR
            </S.AbortButton>
          </S.FormActions>
        </S.FormPanel>
      </S.Content>
    </S.Page>
  );
}