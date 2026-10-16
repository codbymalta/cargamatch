import AppHeader from "@/src/components/AppHeader";
import { Button } from "@/src/components/Button/Button";
import type {
  FleetDispatch,
  FleetStatusProps,
} from "./FleetStatus.types";
import * as S from "./FleetStatus.styles";

const dispatches: FleetDispatch[] = [
    {
        id: "1P6MA8TDX8873SM",
        cargoType: "OUTROS",
        status: "ABERTO",
        origin: "Rio de Janeiro",
        destination: "Rio Grande",
        value: "R$ 10.000,00",
        deadline: "14/02/2026",
        candidates: [
            {
                id: "candidate-1",
                name: "MOTORISTA DESCONHECIDO",
                location: "DESCONHECIDO",
                status: "PENDENTE",
            },
        ],
    },
];

export default function FleetStatus({
    onDispatchClick,
    onNewDispatch,
    onAssignDriver,
    onLogout,
}: FleetStatusProps) {
    return (
        <S.Page>
      <AppHeader
        navigation={[
          {
            id: "dispatch",
            label: "DESPACHAR CARGA",
            onClick: onDispatchClick,
          },
          {
            id: "fleet",
            label: "STATUS DE FROTA",
            active: true,
          },
        ]}
        account={{
          label: "FUNÇÃO ATIVA",
          value: "EMPRESA",
        }}
        onLogout={onLogout}
      />

      <S.Content>
        <S.TopRow>
          <S.PageIntro>
            <span className="material-icons">monitor_heart</span>

            <div>
              <h1>STATUS DE FROTA</h1>

              <p>
                &gt; MONITORANDO CARGAS DESPACHADAS E CANDIDATOS
              </p>
            </div>
          </S.PageIntro>

          <S.NewDispatchWrapper>
            <Button type="button" onClick={onNewDispatch}>
              <span className="material-icons">add_box</span>
              NOVO DESPACHO
            </Button>
          </S.NewDispatchWrapper>
        </S.TopRow>

        <S.Divider />

        <S.DispatchList>
          {dispatches.map((dispatch) => (
            <S.DispatchCard key={dispatch.id}>
              <S.DispatchCardHeader>
                <div>
                  <S.DispatchId>
                    ID DE DESPACHO: {dispatch.id}
                  </S.DispatchId>

                  <S.CargoType>{dispatch.cargoType}</S.CargoType>
                </div>

                <S.StatusBadge>{dispatch.status}</S.StatusBadge>
              </S.DispatchCardHeader>

              <S.DispatchInfoGrid>
                <S.InfoItem>
                  <S.InfoLabel>
                    <span className="material-icons">location_on</span>
                    ROTA
                  </S.InfoLabel>

                  <S.RouteValue>
                    {dispatch.origin}

                    <span>→</span>

                    {dispatch.destination}
                  </S.RouteValue>
                </S.InfoItem>

                <S.InfoItem>
                  <S.InfoLabel>
                    <span className="material-icons">attach_money</span>
                    VALOR
                  </S.InfoLabel>

                  <S.HighlightValue>
                    {dispatch.value}
                  </S.HighlightValue>
                </S.InfoItem>

                <S.InfoItem>
                  <S.InfoLabel>
                    <span className="material-icons">
                      calendar_today
                    </span>
                    PRAZO
                  </S.InfoLabel>

                  <S.HighlightValue>
                    {dispatch.deadline}
                  </S.HighlightValue>
                </S.InfoItem>

                <S.InfoItem>
                  <S.InfoLabel>
                    <span className="material-icons">
                      person_outline
                    </span>
                    CANDIDATOS
                  </S.InfoLabel>

                  <S.HighlightValue>
                    {dispatch.candidates.length}
                  </S.HighlightValue>
                </S.InfoItem>
              </S.DispatchInfoGrid>

              <S.CandidateRoster>
                <S.RosterTitle>
                  ROSTER DE CANDIDATOS
                </S.RosterTitle>

                {dispatch.candidates.map((candidate) => (
                  <S.CandidateCard key={candidate.id}>
                    <S.CandidateHeader>
                      <div>
                        <S.CandidateName>
                          {candidate.name}
                        </S.CandidateName>

                        <S.CandidateLocation>
                          LOC: {candidate.location}
                        </S.CandidateLocation>
                      </div>

                      <S.CandidateStatus>
                        {candidate.status}
                      </S.CandidateStatus>
                    </S.CandidateHeader>

                    <Button
                      type="button"
                      onClick={() =>
                        onAssignDriver?.(candidate.id)
                      }
                    >
                      ATRIBUIR MOTORISTA
                    </Button>
                  </S.CandidateCard>
                ))}
              </S.CandidateRoster>
            </S.DispatchCard>
          ))}
        </S.DispatchList>
      </S.Content>
    </S.Page>
  );
}