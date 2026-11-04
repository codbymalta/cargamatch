import styled from "styled-components";

export const Page = styled.main`
  box-sizing: border-box;
  min-height: 100vh;
  padding: ${({ theme }) => theme.spacing.l};
  background:
    radial-gradient(
      circle at 50% 30%,
      ${({ theme }) => `${theme.colors.background.secondary}35`} 0%,
      transparent 48%
    ),
    ${({ theme }) => theme.colors.background.primary};

  @media (max-width: 600px) {
    padding: ${({ theme }) => theme.spacing.m};
  }
`;

export const Content = styled.div`
  width: min(100%, 1360px);
  margin: 0 auto;
  padding: 40px 0 64px;
`;

export const TopRow = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.l};

  @media (max-width: 900px) {
    align-items: flex-start;
    flex-direction: column;
  }

`;

export const PageIntro = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.l};

  > .material-icons {
    color: ${({ theme }) => theme.colors.brand.primary};
    font-size: 40px;
  }

  h1 {
    margin: 0;
    color: ${({ theme }) => theme.colors.text.primary};
    font-family: ${({ theme }) => theme.typography.fontFamily.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.xxl};
    font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
    line-height: ${({ theme }) => theme.typography.lineHeight.small};
  }

  p {
    margin: ${({ theme }) => `${theme.spacing.s} 0 0`};
    color: ${({ theme }) => theme.colors.text.secondary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.s};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  }

  @media (max-width: 600px) {
    align-items: flex-start;

    h1 {
      font-size: ${({ theme }) => theme.typography.fontSize.xl};
    }
  }
`;

export const NewDispatchWrapper = styled.div`
  display: flex;
  width: 420px;
  flex: 0 0 auto;
  gap: ${({ theme }) => theme.spacing.m};

  > button {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    min-height: 48px;
    gap: ${({ theme }) => theme.spacing.s};

    .material-icons {
      font-size: ${({ theme }) => theme.typography.fontSize.l};
    }
  }

  @media (max-width: 900px) {
    width: 100%;
    flex-direction: column;
  }
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  margin: ${({ theme }) => `${theme.spacing.xl} 0`};
  background-color: ${({ theme }) => theme.colors.border.subtle};
`;

export const DispatchList = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.l};
`;

export const Summary = styled.section`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.m};
  margin-bottom: ${({ theme }) => theme.spacing.l};

  span {
    padding: ${({ theme }) => `${theme.spacing.m} ${theme.spacing.l}`};
    border: 1px solid ${({ theme }) => theme.colors.border.subtle};
    background-color: ${({ theme }) => theme.colors.background.card};
    color: ${({ theme }) => theme.colors.text.primary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.s};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  }
`;

export const SortBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.m};
  margin-bottom: ${({ theme }) => theme.spacing.l};

  label {
    color: ${({ theme }) => theme.colors.text.secondary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.s};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  }

  @media (max-width: 600px) {
    align-items: stretch;
    flex-direction: column;
  }
`;

export const SortSelect = styled.select`
  min-height: 44px;
  padding: ${({ theme }) => `0 ${theme.spacing.m}`};
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  background: ${({ theme }) => theme.colors.background.card};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const DispatchCard = styled.article`
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  border-left: 5px solid ${({ theme }) => theme.colors.brand.primary};
  background-color: ${({ theme }) => theme.colors.background.card};
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.18);
`;

export const DispatchCardHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.l};
  min-height: 114px;
  padding: ${({ theme }) => `${theme.spacing.l} ${theme.spacing.xl}`};

  @media (max-width: 600px) {
    align-items: flex-start;
    flex-direction: column;
    padding: ${({ theme }) => theme.spacing.l};
  }
`;

export const DispatchId = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.brand.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.s};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
`;

export const CargoType = styled.h2`
  margin: ${({ theme }) => `${theme.spacing.m} 0 0`};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: 28px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.normal};
`;

export const StatusBadge = styled.span`
  flex: 0 0 auto;
  padding: ${({ theme }) => `${theme.spacing.s} ${theme.spacing.m}`};
  border: 2px solid ${({ theme }) => theme.colors.brand.primary};
  color: ${({ theme }) => theme.colors.brand.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.m};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const ProgressSteps = styled.div<{ $step: number }>`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.s};
  padding: ${({ theme }) => `${theme.spacing.m} ${theme.spacing.xl}`};
  border-top: 1px solid ${({ theme }) => theme.colors.border.subtle};

  span {
    color: ${({ theme }) => theme.colors.text.secondary};
    font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
    font-size: ${({ theme }) => theme.typography.fontSize.xs};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  }

  span:nth-child(-n + ${({ $step }) => $step}) {
    color: ${({ theme }) => theme.colors.brand.primary};
  }

  @media (max-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: ${({ theme }) => theme.spacing.l};
  }
`;

export const DispatchInfoGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  background: linear-gradient(
    90deg,
    ${({ theme }) => `${theme.colors.background.secondary}85`},
    ${({ theme }) => `${theme.colors.background.card}20`}
  );
  border-top: 1px solid ${({ theme }) => theme.colors.border.subtle};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.subtle};

    @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const InfoItem = styled.div`
  min-width: 0;
  min-height: 118px;
  padding: ${({ theme }) => theme.spacing.xl};

  & + & {
    border-left: 1px solid ${({ theme }) => theme.colors.border.subtle};
  }

  @media (max-width: 900px) {
    &:nth-child(3) {
      border-left: 0;
      border-top: 1px solid ${({ theme }) => theme.colors.border.subtle};
    }

    &:nth-child(4) {
      border-top: 1px solid ${({ theme }) => theme.colors.border.subtle};
    }
  }

  @media (max-width: 600px) {
    min-height: auto;
    padding: ${({ theme }) => theme.spacing.l};
    border-left: 0;

    & + & {
      border-left: 0;
      border-top: 1px solid ${({ theme }) => theme.colors.border.subtle};
    }
  }
`;

export const InfoLabel = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.s};
  margin-bottom: ${({ theme }) => theme.spacing.m};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.s};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};

  .material-icons {
    font-size: ${({ theme }) => theme.typography.fontSize.l};
  }
`;

export const RouteValue = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.s};
  margin: 0;
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.l};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};

  span {
    color: ${({ theme }) => theme.colors.brand.primary};
    font-size: ${({ theme }) => theme.typography.fontSize.xl};
  }
`;

export const HighlightValue = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.brand.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const CandidateRoster = styled.section`
  min-height: 266px;
  padding: ${({ theme }) => theme.spacing.xl};
`;

export const RosterTitle = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing.l};
  padding-left: ${({ theme }) => theme.spacing.m};
  border-left: 3px solid ${({ theme }) => theme.colors.brand.primary};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.l};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const CandidateCard = styled.article`
  width: min(100%, 500px);
  min-height: 160px;
  padding: ${({ theme }) => theme.spacing.l};
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  border-left: 4px solid ${({ theme }) => theme.colors.brand.primary};
  background: linear-gradient(
    90deg,
    ${({ theme }) => `${theme.colors.background.secondary}70`},
    ${({ theme }) => `${theme.colors.background.card}70`}
  );

  > button {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    margin-top: ${({ theme }) => theme.spacing.l};
  }
`;

export const CandidateHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.m};
`;

export const CandidateName = styled.h4`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.l};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const CandidateLocation = styled.p`
  margin: ${({ theme }) => `${theme.spacing.s} 0 0`};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.s};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
`;

export const CandidateDetails = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-top: ${({ theme }) => theme.spacing.m};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
`;

export const CandidateStatus = styled.span`
  flex: 0 0 auto;
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.s}`};
  border: 1px solid ${({ theme }) => theme.colors.brand.primary};
  color: ${({ theme }) => theme.colors.brand.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.s};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const EmptyMessage = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.s};
`;

export const EditButton = styled.button`
  min-height: 44px;
  margin-top: ${({ theme }) => theme.spacing.l};
  padding: ${({ theme }) => `${theme.spacing.s} ${theme.spacing.l}`};
  border: 1px solid ${({ theme }) => theme.colors.brand.primary};
  background: transparent;
  color: ${({ theme }) => theme.colors.brand.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.s};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => `${theme.colors.brand.primary}18`};
  }
`;

export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: center;
  padding: ${({ theme }) => theme.spacing.l};
  background: rgba(0, 0, 0, 0.72);
`;

export const ConfirmationModal = styled.section`
  width: min(100%, 520px);
  padding: ${({ theme }) => theme.spacing.xl};
  border: 1px solid ${({ theme }) => theme.colors.brand.primary};
  border-left: 5px solid ${({ theme }) => theme.colors.brand.primary};
  background: ${({ theme }) => theme.colors.background.card};
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);

  > .material-icons { color: ${({ theme }) => theme.colors.brand.primary}; font-size: 34px; }
  h2 { margin: ${({ theme }) => `${theme.spacing.m} 0`}; color: ${({ theme }) => theme.colors.text.primary}; }
  p, small { color: ${({ theme }) => theme.colors.text.secondary}; }
  strong { color: ${({ theme }) => theme.colors.brand.primary}; }
`;

export const ConfirmationDetails = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.s};
  margin: ${({ theme }) => `${theme.spacing.l} 0`};
  padding: ${({ theme }) => theme.spacing.m};
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.s};
`;

export const ConfirmationActions = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.m};
  margin-top: ${({ theme }) => theme.spacing.l};
  > button { min-height: 48px; }
`;

export const CancelConfirmationButton = styled.button`
  border: 1px solid ${({ theme }) => theme.colors.border.subtle};
  background: transparent;
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  cursor: pointer;
`;

