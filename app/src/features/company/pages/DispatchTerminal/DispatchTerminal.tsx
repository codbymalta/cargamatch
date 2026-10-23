"use client";

import { useState, type FormEvent } from "react";
import AppHeader from "@/src/components/AppHeader";
import { Button } from "@/src/components/Button/Button";
import { FormField } from "@/src/components/FormField/FormField";
import { Input } from "@/src/components/Input/Input";
import { ProgressBar } from "@/src/components/ProgressBar/ProgressBar";
import { Select } from "@/src/components/Select/Select";
import { useRouter } from "next/navigation";
import { useRequireAuth } from "@/src/features/auth/hooks/useRequireAuth";
import { logoutSession } from "@/src/features/auth/services/authApi";
import { createFreight } from "@/src/features/freight/services/freightApi";
import type { DispatchFormData } from "./DispatchTerminal.types";
import * as S from "./DispatchTerminal.styles";

type SubmissionFeedback = {
  type: "success" | "error";
  message: string;
};

const initialFormData: DispatchFormData = {
  origin: "",
  destination: "",
  cargoType: "",
  containerType: "",
  containerQuantity: "",
  weight: "",
  value: "",
  deadline: "",
};

function getMinimumDeadline() {
  const tomorrow = new Date();

  tomorrow.setDate(tomorrow.getDate() + 1);

  return tomorrow.toISOString().slice(0, 10);
}

export default function DispatchTerminal() {
  useRequireAuth("despachante");

  const router = useRouter();
  const [formData, setFormData] =
    useState<DispatchFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);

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
  const minimumDeadline = getMinimumDeadline();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setFeedback(null);

      const response = await createFreight({
        origin: formData.origin,
        destination: formData.destination,
        cargoType: formData.cargoType,
        containerType: formData.containerType,
        containerQuantity: Number(formData.containerQuantity),
        weight: Number(formData.weight),
        value: Number(formData.value),
        deadline: formData.deadline,
      });

      setFormData(initialFormData);
      setFeedback({ type: "success", message: response.message });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Não foi possível cadastrar o frete.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleAbort() {
    setFormData(initialFormData);
    setFeedback(null);
  }

  async function handleLogout() {
    try {
      await logoutSession();
    } finally {
      router.replace("/login");
    }
  }

  return (
    <S.Page>
      <AppHeader
        brandIcon="local_shipping"
        navigation={[
          {
            id: "dispatch",
            label: "DESPACHAR CARGA",
            active: true,
            onClick: () => router.push("/despachante/fretes"),
          },
          {
            id: "fleet",
            label: "STATUS DE FROTA",
            onClick: () => router.push("/despachante/frota"),
          },
        ]}
        account={{
          label: "FUNÇÃO ATIVA",
          value: "DESPACHANTE",
        }}
        onLogout={handleLogout}
      />

      <S.Content>
        <S.PageIntro>
          <S.IntroIcon>
            <span className="material-symbols-outlined" aria-hidden="true">
              database
            </span>
          </S.IntroIcon>

          <div>
            <h1>TERMINAL DE DESPACHO</h1>
            <p>&gt; PREENCHA OS DADOS PARA PUBLICAR O FRETE</p>
          </div>
        </S.PageIntro>

        <S.Divider />

        <S.FormPanel onSubmit={handleSubmit}>
          <S.IntegrityHeader>
            <span>PREENCHIMENTO DO FORMULÁRIO</span>
            <strong>{progress}%</strong>
          </S.IntegrityHeader>

          <S.ProgressFrame>
            <ProgressBar value={progress} />
          </S.ProgressFrame>

          <S.FormSection>
            <S.SectionTitle>ROTA DO FRETE</S.SectionTitle>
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
            <S.SectionTitle>CLASSIFICAÇÃO DA CARGA</S.SectionTitle>
            <S.FieldGrid>
              <FormField
                label="TIPO DE CARGA"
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
                  <option value="Carga geral">CARGA GERAL</option>
                  <option value="Carga refrigerada">CARGA REFRIGERADA</option>
                  <option value="Contêiner">CONTÊINER</option>
                  <option value="Carga perigosa">CARGA PERIGOSA</option>
                </Select>
              </FormField>

              <FormField label="TIPO DE CONTÊINER" htmlFor="containerType">
                <Select
                  id="containerType"
                  name="containerType"
                  value={formData.containerType}
                  onChange={(event) =>
                    updateField("containerType", event.target.value)
                  }
                  required
                >
                  <option value="" disabled>
                    SELECIONE O TIPO DE CONTÊINER
                  </option>
                  <option value="20 pés">20 PÉS</option>
                  <option value="40 pés">40 PÉS</option>
                  <option value="Refrigerado">REFRIGERADO</option>
                </Select>
              </FormField>
            </S.FieldGrid>
          </S.FormSection>

          <S.FormSection>
            <S.SectionTitle>VOLUME E PESO</S.SectionTitle>
            <S.FieldGrid>
              <FormField
                label="QUANTIDADE DE CONTÊINERES"
                htmlFor="containerQuantity"
              >
                <Input
                  id="containerQuantity"
                  name="containerQuantity"
                  type="number"
                  min="1"
                  step="1"
                  value={formData.containerQuantity}
                  onChange={(event) =>
                    updateField("containerQuantity", event.target.value)
                  }
                  required
                />
              </FormField>

              <FormField label="PESO TOTAL (KG)" htmlFor="weight">
                <Input
                  id="weight"
                  name="weight"
                  type="number"
                  min="1"
                  step="1"
                  value={formData.weight}
                  onChange={(event) =>
                    updateField("weight", event.target.value)
                  }
                  required
                />
              </FormField>
            </S.FieldGrid>
          </S.FormSection>

          <S.FormSection>
            <S.SectionTitle>CONDIÇÕES DA OFERTA</S.SectionTitle>
            <S.FieldGrid>
              <FormField label="REMUNERAÇÃO (R$)" htmlFor="value">
                <Input
                  id="value"
                  name="value"
                  type="number"
                  min="0.01"
                  step="0.01"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={formData.value}
                  onChange={(event) =>
                    updateField("value", event.target.value)
                  }
                  required
                />
              </FormField>

              <FormField
                label="PRAZO DE ENTREGA"
                htmlFor="deadline"
              >
                <Input
                  id="deadline"
                  name="deadline"
                  type="date"
                  min={minimumDeadline}
                  value={formData.deadline}
                  onChange={(event) =>
                    updateField("deadline", event.target.value)
                  }
                  required
                />
              </FormField>
            </S.FieldGrid>
          </S.FormSection>

          {feedback && (
            <S.FormFeedback
              $variant={feedback.type}
              role={feedback.type === "error" ? "alert" : "status"}
            >
              {feedback.message}
            </S.FormFeedback>
          )}

          <S.FormActions>
            <Button type="submit" disabled={isSubmitting}>
              <span className="material-icons" aria-hidden="true">
                send
              </span>
              {isSubmitting ? "PUBLICANDO..." : "PUBLICAR FRETE"}
            </Button>

            <S.AbortButton
              type="button"
              disabled={isSubmitting}
              onClick={handleAbort}
            >
              <span className="material-icons" aria-hidden="true">
                cancel
              </span>
              LIMPAR FORMULÁRIO
            </S.AbortButton>
          </S.FormActions>
        </S.FormPanel>
      </S.Content>
    </S.Page>
  );
}
