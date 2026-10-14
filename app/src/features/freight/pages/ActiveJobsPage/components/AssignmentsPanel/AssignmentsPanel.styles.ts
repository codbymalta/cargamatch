import styled from "styled-components";
import { Button } from "@/src/components/Button/Button";
import { Card } from "@/src/components/Card/Card";

export const PanelContainer = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.spacing.l};
`;

export const AssignmentCard = styled(Card)`
  padding: 0;
  overflow: hidden;
  border-left: 4px solid ${({ theme }) => theme.colors.brand.primary};
`;

export const AssignmentHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.m};
  padding: ${({ theme }) => theme.spacing.m} ${({ theme }) => theme.spacing.l};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.subtle};

  @media (max-width: 650px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const DispatcherInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.s};
`;

export const DispatcherIcon = styled.span`
  color: ${({ theme }) => theme.colors.brand.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
`;

export const DispatcherName = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.m};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  text-transform: uppercase;
`;

export const AssignmentDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: ${({ theme }) => theme.spacing.l} 0;

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.l};
    padding: ${({ theme }) => theme.spacing.l};
  }
`;

export const DetailBlock = styled.div`
  min-width: 0;
  padding: 0 ${({ theme }) => theme.spacing.l};

  & + & {
    border-left: 1px solid ${({ theme }) => theme.colors.border.subtle};
  }

  @media (max-width: 650px) {
    padding: 0;

    & + & {
      border-top: 1px solid ${({ theme }) => theme.colors.border.subtle};
      border-left: 0;
      padding-top: ${({ theme }) => theme.spacing.l};
    }
  }
`;

export const DetailLabel = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.s};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  text-transform: uppercase;
`;

export const DetailValue = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.l};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const Route = styled.p`
  margin: ${({ theme }) => theme.spacing.s} 0 0;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.s};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const ActionFooter = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.l};
  padding: ${({ theme }) => theme.spacing.m} ${({ theme }) => theme.spacing.l};
  border-top: 1px solid ${({ theme }) => theme.colors.border.subtle};

  @media (max-width: 650px) {
    align-items: stretch;
    flex-direction: column;
  }
`;

export const ActionNotice = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.brand.primary};
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing.wide};
  text-transform: uppercase;
`;

export const ActionButtons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.s};

  @media (max-width: 650px) {
    flex-direction: column;
  }
`;

export const AcceptButton = styled(Button)`
  width: auto;
  min-width: 190px;

  @media (max-width: 650px) {
    width: 100%;
  }
`;

export const RejectButton = styled(Button)`
  width: auto;
  min-width: 120px;
  border-color: ${({ theme }) => theme.colors.brand.secondary};
  color: ${({ theme }) => theme.colors.text.secondary};

  &:hover {
    background-color: ${({ theme }) => theme.colors.background.tertiary};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  @media (max-width: 650px) {
    width: 100%;
  }
`;

export const AccentValue = styled(DetailValue)`
    color: ${({ theme }) => theme.colors.brand.primary};
`;