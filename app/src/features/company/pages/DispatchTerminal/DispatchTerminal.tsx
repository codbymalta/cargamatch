"use client";

import { useEffect, useState, type FormEvent } from "react";
import AppHeader from "@/src/components/AppHeader";
import { Button } from "@/src/components/Button/Button";
import { FormField } from "@/src/components/FormField/FormField";
import { Input } from "@/src/components/Input/Input";
import { ProgressBar } from "@/src/components/ProgressBar/ProgressBar";
import { Select } from "@/src/components/Select/Select";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useRequireAuth } from "@/src/features/auth/hooks/useRequireAuth";
import { logoutSession } from "@/src/features/auth/services/authApi";
import {
  createFreight,
  listDispatcherFreights,
  updateFreight,
} from "@/src/features/freight/services/freightApi";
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

function formatCurrencyInput(value: string) {
  const sanitized = value.replace(/[^\d,]/g, "");
  const [integerPart = "", decimalPart] = sanitized.split(",");
  const normalizedInteger = integerPart.replace(/^0+(?=\d)/, "") || "0";
  const formattedInteger = normalizedInteger.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return decimalPart === undefined
    ? `R$ ${formattedInteger}`
    : `R$ ${formattedInteger},${decimalPart.slice(0, 2)}`;
}

function parseCurrency(value: string) {
  return Number(value.replace("R$", "").replace(/\./g, "").replace(",", ".").trim());
}

export default function DispatchTerminal() {
  useRequireAuth("despachante");

  const router = useRouter();
  const [formData, setFormData] =
    useState<DispatchFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);
  const [editingFreightId, setEditingFreightId] = useState<number | null>(null);

  useEffect(() => {
    const freightId = Number(new URLSearchParams(window.location.search).get("editar"));

    if (!Number.isInteger(freightId) || freightId <= 0) return;

    void listDispatcherFreights().then((freights) => {
      const freight = freights.find((item) => item.id === freightId);

      if (!freight || freight.status !== "ABERTO") {
        setFeedback({ type: "error", message: "Este frete não está disponível para edição." });
        return;
      }

      setEditingFreightId(freight.id);
      setFormData({
        origin: freight.origin,
        destination: freight.destination,
        cargoType: freight.cargoType,
        containerType: freight.containerType,
        containerQuantity: String(freight.containerQuantity),
        weight: String(freight.weight),
        value: formatCurrencyInput(String(freight.value)),
        deadline: freight.deadline.slice(0, 10),
      });
    }).catch((error) => {
      setFeedback({ type: "error", message: error instanceof Error ? error.message : "Não foi possível carregar o frete." });
    });
  }, []);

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

      const payload = {
        origin: formData.origin,
        destination: formData.destination,
        cargoType: formData.cargoType,
        containerType: formData.containerType,
        containerQuantity: Number(formData.containerQuantity),
        weight: Number(formData.weight),
        value: parseCurrency(formData.value),
        deadline: formData.deadline,
      };
      const response = editingFreightId
        ? await updateFreight(editingFreightId, payload)
        : await createFreight(payload);

      setFormData(initialFormData);
      setFeedback({ type: "success", message: response.message });
      setEditingFreightId(null);
      window.history.replaceState(null, "", "/despachante/fretes");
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
      router.replace("/login");
    } catch {
      toast.error("Não foi possível encerrar a sessão. Tente novamente.");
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
            id: "active",
            label: "FRETES ATIVOS",
            onClick: () => router.push("/despachante/ativos"),
          },
          {
            id: "history",
            label: "HISTÓRICO",
            onClick: () => router.push("/despachante/historico"),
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
            <h1>{editingFreightId ? "EDITAR FRETE" : "TERMINAL DE DESPACHO"}</h1>
            <p>&gt; {editingFreightId ? "ATUALIZE OS DADOS ENQUANTO O FRETE ESTIVER ABERTO" : "PREENCHA OS DADOS PARA PUBLICAR O FRETE"}</p>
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
                  type="text"
                  inputMode="decimal"
                  placeholder="R$ 0,00"
                  value={formData.value}
                  onChange={(event) =>
                    updateField("value", formatCurrencyInput(event.target.value))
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
              {isSubmitting
                ? editingFreightId ? "ATUALIZANDO..." : "PUBLICANDO..."
                : editingFreightId ? "SALVAR ALTERAÇÕES" : "PUBLICAR FRETE"}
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
